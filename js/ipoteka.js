let globalIpotekaFaiz = 4; 

document.querySelectorAll('.faiz-btn').forEach(button => {
    button.addEventListener('click', function() {
        document.querySelectorAll('.faiz-btn').forEach(b => b.classList.remove('secilmis-faiz'));
        this.classList.add('secilmis-faiz');
        globalIpotekaFaiz = parseInt(this.innerText);
        hesablaI();
    });
});

function hesablaI (){
    const iamount = document.getElementById('iamount').value;
    const imonth = document.getElementById('imonth').value;
   
    document.getElementById('iamountvalue').innerText = iamount;
    document.getElementById('imonthvalue').innerText = imonth;



const mebleg = Number(iamount) + (iamount * 0.14);
const mebleg1 = iamount - (iamount  *0.1);



const netice = (mebleg / imonth).toFixed(2);
const netice1 = (mebleg1/imonth).toFixed(2);



    let iresult = document.getElementById('iresult')
    let iresult1 = document.getElementById('iresult1')
    let iresult2 = document.getElementById('iresult2');

    if (iresult2) {
        iresult2.innerText = globalIpotekaFaiz + " %";
    }


    
    iresult.innerText = netice + " ₼";
    iresult1.innerText = netice1 + " ₼";
   
    
}