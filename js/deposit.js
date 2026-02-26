function deyis2 (d){
    if(d === 'usd'){
        document.getElementById('azn-yeri').style.display = 'none'
        document.getElementById('usd-yeri').style.display = 'block'
    }
    else{
        document.getElementById('azn-yeri').style.display = 'block'
        document.getElementById('usd-yeri').style.display = 'none'

    }
}

function deyis3 (d1){
    if(d1 === 'ay'){
        document.getElementById('il-yeri').style.display = 'none'
        document.getElementById('ay-yeri').style.display = 'block'
    }
    else{
        document.getElementById('il-yeri').style.display = 'block'
        document.getElementById('ay-yeri').style.display = 'none'

    }
}

function hesablaUD (){
    const udamount = document.getElementById('udamount').value;
    

    document.getElementById('udamountvalue').innerText = udamount;
   

const mebleg = Number(udamount) + (udamount * 0.14);
const mebleg1 = udamount - udamount  * 0.01;
const mebleg2 = (udamount * 0.0009);

const netice = mebleg.toFixed(2);
const netice1 = mebleg1.toFixed(2);
const netice2 = mebleg2.toFixed(2);


    let udresult = document.getElementById('udresult')
    let udresult1 = document.getElementById('udresult1')
    let udresult2 = document.getElementById('udresult2')
    


    udresult.innerText = netice + " $";
    udresult1.innerText = netice1 + " $";
    udresult2.innerText = netice2 + " %";
   
}




