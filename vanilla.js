function Segitiga(baris) {
    let hasil = '';
    let spasi = ' ';
    for (let i = 1; i <= baris; i=i+2) {
        for (let k = baris; k > i; k--) {
            hasil += spasi;
        }
        for (let j = 1; j <= i; j++) {
            hasil += 'X ';
        }
        hasil += '\n';
    }
    return hasil;
}

const gambarSegitiga = [Segitiga(3), Segitiga(5), Segitiga(7), Segitiga(9)];
for (let i = 0; i < gambarSegitiga.length; i++) {
    document.getElementById('segitiga').textContent += gambarSegitiga[i] + '\n';
}