var Grade ="75";
switch(true){
    case Grade>=90:
        console.log("Excellent");
        break;
    case Grade>=80:
        console.log("Very Good");
        break;
    case Grade>=70:
        console.log("Average");
        break;
    case Grade>=60:
        console.log("Pass");
        break;
    case Grade<=60:
        console.log("Fail");
        break;
    default:
        console.log("Invalid grade");
}