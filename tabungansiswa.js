let saldo = 0;

for(let i = 1; i <=12; i++){
    saldo += 50000
    if(i % 2 == 0){
        saldo +=10000
    }if (i % 3 == 0){
        let bunga = saldo * 0.02;
        saldo += bunga;
    }
    console.log("saldo dalan bulan ke"+ i + " : " + saldo);
    console.log("bunga bulan ke"+ i + " : " + bunga);
}