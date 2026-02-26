function deyis1 (a){
    if(a === 'elektrik'){
        document.getElementById('elektrik-yeri').style.display = 'block'
        document.getElementById('hibrid-yeri').style.display = 'none'
        document.getElementById('diger-yeri').style.display = 'none'
    }
    else if (a === 'hibrid'){
        document.getElementById('elektrik-yeri').style.display = 'none'
        document.getElementById('hibrid-yeri').style.display = 'block'
        document.getElementById('diger-yeri').style.display = 'none'
    }
    else{
        document.getElementById('elektrik-yeri').style.display = 'none'
        document.getElementById('hibrid-yeri').style.display = 'none'
        document.getElementById('diger-yeri').style.display = 'block'
    }
}

function hesablaE (){
    const eamount = document.getElementById('eamount').value;
    const emonth = document.getElementById('emonth').value;
    const epercent = document.getElementById('epercent').value;

    document.getElementById('eamountvalue').innerText = eamount;
    document.getElementById('emonthvalue').innerText = emonth;
    document.getElementById('epercentvalue').innerText = epercent;


const mebleg = Number(eamount) + (eamount * 0.14);
const mebleg1 = eamount - (eamount * epercent / 100);
const mebleg2 = (eamount - (eamount * epercent / 100)) * 0.01;
const mebleg3 = (eamount * 0.0009);
const mebleg4 = mebleg1 + (mebleg1 * 0.14) + mebleg3;

const netice = (mebleg / emonth).toFixed(2);
const netice1 = (mebleg1/emonth).toFixed(2);
const netice2 = (mebleg2/emonth).toFixed(2);
const netice3 = (mebleg3/emonth).toFixed(2);
const netice4 = (mebleg4/emonth).toFixed(2);

    let eresult = document.getElementById('eresult')
    let eresult1 = document.getElementById('eresult1')
    let eresult2 = document.getElementById('eresult2')
    let eresult3 = document.getElementById('eresult3')
    let eresult4 = document.getElementById('eresult4')


    eresult.innerText = netice + " ₼";
    eresult1.innerText = netice1 + " ₼";
    eresult2.innerText = netice2 + " ₼";
    eresult3.innerText = netice3 + " %";
    eresult4.innerText = netice4  + " ₼";
}


function hesablaD(){
    const damount = document.getElementById('damount').value;
    const dmonth = document.getElementById('dmonth').value;
    const dpercent = document.getElementById('dpercent').value;

    document.getElementById('damountvalue').innerText = damount;
    document.getElementById('dmonthvalue').innerText = dmonth;
    document.getElementById('dpercentvalue').innerText = dpercent;


const mebleg5 = Number(damount) + (damount * 0.14);
const mebleg6 = damount - (damount * dpercent / 100);
const mebleg7 = (damount - (damount * dpercent / 100)) * 0.01;
const mebleg8 = (damount * 0.0009);
const mebleg9 = mebleg6 + (mebleg6 * 0.14) + mebleg8;

const netice5 = (mebleg5 / dmonth).toFixed(2);
const netice6 = (mebleg6/dmonth).toFixed(2);
const netice7 = (mebleg7/dmonth).toFixed(2);
const netice8 = (mebleg8/dmonth).toFixed(2);
const netice9 = (mebleg9/dmonth).toFixed(2);

    let dresult = document.getElementById('dresult')
    let dresult1 = document.getElementById('dresult1')
    let dresult2 = document.getElementById('dresult2')
    let dresult3 = document.getElementById('dresult3')
    let dresult4 = document.getElementById('dresult4')


    dresult.innerText = netice5 + " ₼";
    dresult1.innerText = netice6 + " ₼";
    dresult2.innerText = netice7 + " ₼";
    dresult3.innerText = netice8 + " %";
    dresult4.innerText = netice9  + " ₼";
}


function hesablaH(){
    const hamount = document.getElementById('hamount').value;
    const hmonth = document.getElementById('hmonth').value;
    const hpercent = document.getElementById('hpercent').value;

    document.getElementById('hamountvalue').innerText = hamount;
    document.getElementById('hmonthvalue').innerText = hmonth;
    document.getElementById('hpercentvalue').innerText = hpercent;


const mebleg5 = Number(hamount) + (hamount * 0.14);
const mebleg6 = hamount - (hamount * hpercent / 100);
const mebleg7 = (hamount - (hamount * hpercent / 100)) * 0.01;
const mebleg8 = (hamount * 0.0009);
const mebleg9 = mebleg6 + (mebleg6 * 0.14) + mebleg8;

const netice5 = (mebleg5 / hmonth).toFixed(2);
const netice6 = (mebleg6/hmonth).toFixed(2);
const netice7 = (mebleg7/hmonth).toFixed(2);
const netice8 = (mebleg8/hmonth).toFixed(2);
const netice9 = (mebleg9/hmonth).toFixed(2);

    let hresult = document.getElementById('hresult')
    let hresult1 = document.getElementById('hresult1')
    let hresult2 = document.getElementById('hresult2')
    let hresult3 = document.getElementById('hresult3')
    let hresult4 = document.getElementById('hresult4')


    hresult.innerText = netice5 + " ₼";
    hresult1.innerText = netice6 + " ₼";
    hresult2.innerText = netice7 + " ₼";
    hresult3.innerText = netice8 + " %";
    hresult4.innerText = netice9  + " ₼";
}



