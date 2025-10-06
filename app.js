// Elements
let QrCodeSect = document.getElementById("QrCodeSect")

let userInp = document.getElementById("userInp")
let errorMessg = document.getElementById("errorMessg")
let generateBtn = document.getElementById("generateBtn")

let userTxtURL = document.getElementById("userTxtURL")
let QrCodeImg = document.getElementById("QrCodeImg")
let downloadBtn = document.getElementById("downloadBtn")

// Qr Code Generate Button Functionality
function generateQrCode() {
    errorMessg.innerText = ""

    setTimeout(() => {

        QrCodeSect.classList.remove("hidden")
        userTxtURL.innerText = userInp.value
        
        QrCodeImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${userInp.value}`
        
        userInp.value = ""
        errorMessg.innerText = ""
        
    }, 2000);

}

// Qr Code Generate Button handling
generateBtn.addEventListener("click" , () => {
    
    if (!userInp.value.trim()) {
        errorMessg.innerText = "Please enter a URL or Text"
    }
    else{
        generateQrCode()
        errorMessg.innerText = "Generating ..."
    }

})

// QR Code Download functionality
downloadBtn.addEventListener("click" , async () => {

    let src = QrCodeImg.src
    if (!src) return

    let response = await fetch(src)
    let blob = await response.blob()
    let url = URL.createObjectURL(blob)

    let a = document.createElement("a")
    a.href = url
    a.download = "QrCode.png"

    document.body.appendChild(a)
    a.click()
    a.remove()

    URL.revokeObjectURL(url)

})