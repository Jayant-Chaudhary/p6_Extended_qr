// this is the second version of this file
import QRCode from "https://esm.sh/qrcode";

let submit_btn = document.getElementById("convert_qr");

//global vars
let qrdat = [];
let filetype;

//file input logic
let fileInput = document.getElementById("txt_input");
let filestring = "";
fileInput.addEventListener("change", function (e) {
  const file = e.target.files[0];
  if (!file) {
    console.log("error in the file processing");
    return;
  }
  
  filetype = file.type;
  encoderfile(file);
});

//file encoder function
async function encoderfile(file) {
  const compresionfile = file
    .stream()
    .pipeThrough(new CompressionStream("gzip"));
  const compressbuffer = await new Response(compresionfile).arrayBuffer();
  const base64 = btoa(
    new Uint8Array(compressbuffer).reduce(
      (data, byte) => data + String.fromCharCode(byte, ""),
      "",
    ),
  );
  qrdata(base64);
}

//creating qr input
function qrdata(input) {
  let chunkSize = 500;
  const totalChunks = Math.ceil(input.length / chunkSize);
  chunkSize = Math.ceil(input.length / totalChunks);
  console.log(chunkSize);
  for (let i = 0; i < totalChunks; i++) {
    const start = i * chunkSize;
    const end = start + chunkSize;
    const bytechunk = input.slice(start, end);
    const payload = `${i + 1}|${totalChunks}||${bytechunk}||Add@#1||ft:${filetype}`;
    qrdat.push(payload);
    console.log("payload is prepared for " + i + "/" + totalChunks);
  }
  console.log("output is generated");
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
      <h3>Q.R Code ${index + 1} out of ${totalChunks} </h3>
      <label>
      <button class="btn-prev">Prev Q.R</button>
      <button class="btn-nxt">Next Q.R</button>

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
