function jawab(pilihan) {
  const hasil = document.getElementById("hasil");

  if (pilihan === 'a') {
    hasil.innerText = "bohong 😌";
  } else if (pilihan === 'b') {
    hasil.innerText = "cuma suka doang?? aku nangis";
  } else if (pilihan === 'c') {
    hasil.innerText = "HEH APAAN TUH 😭";
  }
}

// tombol kabur
const kabur = document.getElementById("kabur");
kabur.addEventListener("mouseover", () => {
  kabur.style.transform =
    `translate(${Math.random()*100 - 50}px, ${Math.random()*100 - 50}px)`;
});
