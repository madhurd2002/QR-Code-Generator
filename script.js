let texturl = document.getElementById('texturl')
let imgBox = document.getElementById('imgBox')
let qrimg = document.getElementById('qrimg')
let colorInput = document.getElementById('qrColor')



texturl.addEventListener("keyup", (e)=>{
    if (e.key === "Enter"){
        QrGenerator();
    }
})


const QrGenerator = ()=>{
    
    
    if(texturl.value.trim()=== ""){
        alert('Please Enter Text or URL')
        return;
    }

    let color = colorInput.value.substring(1);    

    qrimg.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + texturl.value + "&color=" + color;

    qrimg.onload = () =>{
        qrimg.classList.add('show')
        alert("QR Code generated successfully!");

    };

}


