const imagePreview = document.getElementById("imagePreview");
const imageInput = document.getElementById("imageInput");

imageInput.addEventListener("input", function(){
    const file = this.files[0];
    if (file){
        const reader = new FileReader();
        reader.onload = function(e){
            imagePreview.src = e.target.result;
            imagePreview.style.display = 'block';
        }
        reader.readAsDataURL(file);
    }

});