// Formun gönderilme anını yakalıyoruz
document.getElementById("iletisim-formu").addEventListener("submit", function(olay) {
  
    olay.preventDefault();
    
    alert("Mesajınız ablama başarıyla gönderildi! En kısa sürede dönüş yapacaktır.");
    
    
    this.reset();
});

document.getElementById("iletisim-formu").addEventListener("submit", function(event) {

    event.preventDefault(); 


    const adSoyad = document.querySelector('input[name="adsoyad"]').value;
    const eposta = document.querySelector('input[name="eposta"]').value;
    const mesaj = document.querySelector('textarea[name="mesaj"]').value;


    if (adSoyad.trim() === "" || eposta.trim() === "" || mesaj.trim() === "") {
        alert("Lütfen tüm zorunlu alanları doldurun!");
        return; 
    }

   
    const formspreeURL = "https://formspree.io/f/BURAYA_FORMSPREE_KODUNU_YAZ"; 

  
    fetch(formspreeURL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            "Müşteri Adı": adSoyad,
            "E-posta Adresi": eposta,
            "Mesaj": mesaj
        })
    })
    .then(response => {
        if (response.ok) {
          
            alert(`Mesajınız ablama başarıyla iletildi! En kısa sürede dönüş yapacaktır.`);
   
            this.reset();
        } else {
            alert("Bir hata oluştu, lütfen formu daha sonra tekrar göndermeyi deneyin.");
        }
    })
    .catch(error => {
        alert("Bağlantı hatası! İnternet bağlantınızı kontrol edin.");
    });
});