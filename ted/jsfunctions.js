// Aiden B
// 4/24/26
// EVIDENCE: JS Functions



function triangleBase() {
    const base = prompt("enter base of right triangle");
    return parseFloat(base);
}
function triangleHeight() {
    const height = prompt("enter height of right triangle");
    return parseFloat(height);
}



function calculateTriangle (triangleBase, triangleHeight){
   const area = (triangleBase * triangleHeight) / 2;
   const sentence = `My right traingle has a base of ${triangleBase} and a height of ${triangleHeight} has an area of: ${area}`;
   return sentence
}

// Call the functions to get the base and the height of triangle

// Get triangle base
const theBase = triangleBase()

// Get triangle height
const theHieght = triangleHeight()

// Have JS do the math and show the final answer


alert(calculateTriangle(theBase, theHieght));


















