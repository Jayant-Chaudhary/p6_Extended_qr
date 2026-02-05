const html5QrCode = new Html5Qrcode("reader");
function scan() {
  return new Promise((resolve, reject) => {
    const qrCodeSuccessCallback = (currdecodedText) => {
      html5QrCode
        .stop()
        .then(() => {
          console.log("Scanner stopped.");
          resolve(currdecodedText); // This "returns" the value to your await
        })
        .catch((finalErr) => {
          console.error("Both cameras failed. Reason:", finalErr);
          alert("Camera Error: " + finalErr);
        });
    };

    const config = {
      fps: 10,
      qrbox: { width: 250, height: 250 },
      aspectRatio: 1.0,
    };

    html5QrCode
      .start({ facingMode: "environment" }, config, qrCodeSuccessCallback)
      .catch((err) => {
        // Fallback to user camera if environment fails
        html5QrCode
          .start({ facingMode: "user" }, config, qrCodeSuccessCallback)
          .catch(reject);
      });
  });
}

let result = document.getElementById("sting");
let type = 0;       //1-txt         2-png
let final = "";
async function start() {
  count = 1;
  
  while (true) {
    let currdecodedText = await scan();
    if (currdecodedText != "") {
      single = currdecodedText.indexOf("|");
      double = currdecodedText.indexOf("||");
      curr = parseInt(currdecodedText.slice(0, single));
      total = parseInt(currdecodedText.slice(single + 1, double));

      let dataStart = double + 2;
      let dataEnd = currdecodedText.indexOf("||Add@#1||ft:");
      let currInfo = currdecodedText.slice(dataStart, dataEnd);

      if(currdecodedText.includes("||Add@#1||ft:txt")) type = 1;
      if(currdecodedText.includes("||Add@#1||ft:png")) type = 2;

      if (curr === count) {
        final = final + currInfo.trim();
        if(curr==total){
            break;
        }
        if (
          currdecodedText.includes("||Add@#1||ft:txt") ||
          currdecodedText.includes("||Add@#1||ft:png")
        ) {
          count++;

          // console.log("Next expected QR:", count);
        }
      } else {
        window.alert(
          "Missed QR! You scanned " + curr + " but we need " + count,
        );
      }
    }
    window.alert("Final String: " + final);
  }
alert("Scan Complete!");
document.getElementById("action-container").style.display = "block";
// directly : handleDownload();
  
}
start();


function handleDownload() {

    if (type == 1) {
        const blob = new Blob([final], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'scanned_text.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
    
    
    else if (type == 2) {
        const a = document.createElement('a');
        if (!final.startsWith('data:image')) {
            a.href = 'data:image/png;base64,' + final;
        } else {
            a.href = final;
        }
        a.download = 'scanned_image.png';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    }
}