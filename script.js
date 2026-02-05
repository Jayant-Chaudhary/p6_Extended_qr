// this is the second version of this file
import QRCode from "https://esm.sh/qrcode";

let submit_btn = document.getElementById("convert_qr");

//global vars
let qrdat = [];
let filetype;

//form relading prevvention
const form = document.querySelector("#myform");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  console.log("page prevent from reloading");
});

//button functioning

let fileInput = document.getElementById("txt_input");

let filestring = "";
fileInput.addEventListener("change", function (e) {
  const file = e.target.files[0];
  if (!file) {
    console.log("error in the file processing");
    return;
  }
  const reader = new FileReader();
  if (file.type.startsWith("text/")) {
    reader.onload = function (event) {
      filestring = event.target.result;
      console.log("file is successfully read");
      filetype="txt"
      encoder(filestring);

    };
    reader.readAsText(file);
  }

  if (file.type.startsWith("image/png")) {
    reader.onload = function (event) {
      const base64string = event.target.result;
      filetype="png"
      encoder(base64string);

    };
    reader.readAsDataURL(file);
  }

  function encoder(datastirng) {
    const encoder = new TextEncoder();
    let user_input = datastirng;
    //encoding
    const encoded_data = encoder.encode(user_input);
    // document.getElementById("txt_input").innerHTML = "";
    console.log(encoded_data);
    console.log(encoded_data.length);
    qrdata(encoded_data);
  }
});

//creating qr input
function qrdata(input) {
  const chunkSize = 500;
  const totalChunks = Math.ceil(input.length / chunkSize);
  for (let i = 0; i < totalChunks; i++) {
    const start = i * chunkSize;
    const end = start + chunkSize;
    const bytechunk = input.subarray(start, end);
    const decoder = new TextDecoder();
    const string_decoder = decoder.decode(bytechunk);
    const payload = `${i + 1}|${totalChunks}||${string_decoder}||Add@#1||ft:${filetype}`;
    qrdat.push(payload);
    console.log("payload is this ", payload);
  }
  console.log("this is the output " + qrdat);
  generateQR(qrdat, totalChunks);
}

//qr code generator
function generateQR(inpdata, totalChunks) {
  //qr box creation
  const qr_box = document.querySelector("#card-wrapper");
  inpdata.forEach((data, index) => {
    const new_card = document.createElement("div");
    new_card.id = `card${index + 1}`;
    new_card.classList.add("card");
    qr_box.appendChild(new_card);
    console.log("foreach loop is running");
    generateqrcode(data);

    //qr code generator
    async function generateqrcode(qrarray) {
      const qrcont = document.getElementById(`card${index + 1}`);
      qrcont.innerHTML = `
      <h3>Q.R Code ${index + 1}/"${totalChunks}"</h3>
      <label>
      <button class="btn-prev">prev qr</button>
      <button class="btn-nxt">next qr</button>

      </label>

      
      
      `;
      if (index == 0) {
        let changeActiveClass = document.getElementById("initalCard");
        changeActiveClass.classList.remove("active");
        qrcont.classList.add("active");
      }

      try {
        const url = await QRCode.toDataURL(qrarray);
        const img = document.createElement("img");
        img.src = url;
        qrcont.appendChild(img);
        console.log(`generated qr code|`);
      } catch (error) {
        console.log("qr code gen failed:", error);
      }
      qrcont.insertAdjacentHTML(
        "beforeend",
        `<button class='cnclSharing'>cancel sharing</button>`,
      );
    }
  });
  // for button movement //
}

let count = 1;
const qr_box = document.querySelector("#card-wrapper");
qr_box.addEventListener("click", function (e) {
  if (e.target.classList.contains("btn-nxt")) {
    if (count < qrdat.length) {
      document.getElementById("card" + count).classList.remove("active");
      count++;
      document.getElementById("card" + count).classList.add("active");
    } else {
      alert("This is the final QR code.");
    }
  }
});
qr_box.addEventListener("click", function (e) {
  if (e.target.classList.contains("btn-prev")) {
    if (count > 1) {
      document.getElementById("card" + count).classList.remove("active");
      count--;
      document.getElementById("card" + count).classList.add("active");
    } else {
      alert("This is the first QR code.");
    }
  }
});
qr_box.addEventListener("click", function (e) {
  if (e.target.classList.contains("cnclSharing")) {
    document.getElementById("card" + count).classList.remove("active");
    const cleaner = document.querySelector("#card-wrapper");
    cleaner.innerHTML = "";
    const intialcard = document.getElementById("initalCard");
    intialcard.classList.add("active");
    fileInput.value = "";
    qrdat = [];
    count = 1;
  }
});
