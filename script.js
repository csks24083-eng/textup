const imageInput =
document.getElementById("imageInput");

const ocrButton =
document.getElementById("ocrButton");

const result =
document.getElementById("result");

const copyButton =
document.getElementById("copyButton");

const dropArea =
document.getElementById("dropArea");

let selectedFile = null;

imageInput.addEventListener(
"change",
()=>{

selectedFile =
imageInput.files[0];

}
);

dropArea.addEventListener(
"dragover",
(e)=>{

e.preventDefault();

dropArea.classList.add(
"dragover"
);

}
);

dropArea.addEventListener(
"dragleave",
()=>{

dropArea.classList.remove(
"dragover"
);

}
);

dropArea.addEventListener(
"drop",
(e)=>{

e.preventDefault();

dropArea.classList.remove(
"dragover"
);

selectedFile =
e.dataTransfer.files[0];

dropArea.textContent =
selectedFile.name;

}
);

ocrButton.addEventListener(
"click",
async ()=>{

if(!selectedFile){

alert(
"画像を選択してください"
);

return;

}

result.value =
"文字認識中...";

const {
data:{text}
}
=
await Tesseract.recognize(
selectedFile,
"jpn+eng"
);

result.value = text;

}
);

copyButton.addEventListener(
"click",
()=>{

navigator.clipboard.writeText(
result.value
);

alert(
"コピーしました"
);

}
);