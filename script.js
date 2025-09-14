function generateInvoice(){
    let invoiceTable = document.getElementById('invoiceTable');
    let parkingHours = document.getElementById('hours').value;
    let totalHours = document.getElementById('totalHours');
    totalHours.textContent = parkingHours;
    let twoHoursPassed = document.getElementById('passedHours');
    let extraCost = document.getElementById('extraCost');
    let vatPrice = document.getElementById('vatPrice');
    let finalPrice = document.getElementById('totalCost');
    let errorMsg = document.getElementById("errorMsg");
    let parkingCost =0;
    let firstParkingPeriod = 2;
    let feeTwoHoursCost = 10;
    let moreThanTwoHoursCost = 5;
    let vat = 14;
    
     
    
    if(parkingHours <= 0 || parkingHours == ' '){
        console.log('momo');
       errorMsg.style.display = "block";
       invoiceTable.style.display = "none";
       return;
    }
    if(parkingHours > 0 && parkingHours <= firstParkingPeriod){
        totalHours.textContent = firstParkingPeriod.toString()+' hours';
        twoHoursPassed.textContent = 'NO';
        extraCost.textContent = '0EGP';
        parkingCost = 10;
    }
    else{
        let extraHours = parkingHours - firstParkingPeriod;
        let extraParkingFee = extraHours * moreThanTwoHoursCost;
        totalHours.textContent = parkingHours.toString()+' hours';
        extraCost.textContent = extraParkingFee.toString()+'EGP';
        twoHoursPassed.textContent = 'YES';
        parkingCost = Number(extraCost.textContent.replace('EGP','')) + 10;
        errorMsg.style.display ='none';
    }
    
    errorMsg.style.display = "none";
   let vatCost = (vat/ 100) * parkingCost;
   vatPrice.textContent = vatCost.toString()+'EGP';

   finalPrice.textContent = (parkingCost + vatCost).toString()+'EGP';
   invoiceTable.style.display = "table";
}