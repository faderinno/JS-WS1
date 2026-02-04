// 4. conditionals


var x = 50;
var order = "Beer";
var message = "";

// Ikäryhmät
if (x > 65) {
    message = "<h2>Seniori</h2><p>Hän on yli 65 vuotta vanha.</p>";

} else if (x > 50) {
    message = "<h2>Aikuinen</h2><p>Hän on yli 50!</p>";

} else if (x > 30) {
    message = "<h2>Keskiikäinen</h2><p>Keskiikäinen mies, joka tilasi <strong>" + order + "</strong>.</p>";

} else if (x >= 18) {
    message = "<h2>Nuori aikuinen</h2><p>Olet aikuinen mutta alle 30.</p>";

} else {
    message = "<h2>Alaikäinen</h2><p>Olet ilmeisesti alaikäinen.</p>";
}

// 5. Loops

// looppi 15 kertaa
for (i = 0; i < 15; i++) {

    // satunnainen luku 1-100
    var num = Math.floor(Math.random() * 100) + 1;

    // taulukkoon lisäys
    arr.push(num);

    
    console.log(num);

    
    document.write("<p>" + num + "</p>");
}

// tulostetaan koko taulukko
console.log(arr);


// 6. functions

function addNumbers(a, b) {
    return a + b;
}

// kaksi muuttujaa
var num1 = 60;
var num2 = 50;

// kutsutaan funktiota muuttujilla
var sum = addNumbers(num1, num2);

// tarkistetaan onko summa yli 100
if (sum > 100) {
    alert("Summa on yli 100!");
}

// tulostus lopulta sivulle 
document.write("<p>Ensimmäinen numero: <strong>" + num1 + "</strong></p>");
document.write("<p>Toinen numero: <strong>" + num2 + "</strong></p>");
document.write("<p>Summa: <strong>" + sum + "</strong></p>");


// 7. Objects 

// yksi henkilö-olio
var person1 = {
    firstName: "John",
    lastName: "Doe",
    age: 50,
    eyeColor: "blue",
    address: "Main Street 12",
    telephone: "040-1234567",

    // anonyymi
    printInfo: function() {
        console.log("Name: " + this.firstName + " " + this.lastName);
        console.log("Age: " + this.age);
        console.log("Eye color: " + this.eyeColor);
        console.log("Address: " + this.address);
        console.log("Telephone: " + this.telephone);
    }
};

// print person1
person1.printInfo();

// taulukko 4 henkilöä
var persons = [
    {
        firstName: "John",
        lastName: "Doe",
        age: 50
    },
    {
        firstName: "Anna",
        lastName: "Smith",
        age: 22
    },
    {
        firstName: "Mike",
        lastName: "Brown",
        age: 17
    },
    {
        firstName: "Laura",
        lastName: "Wilson",
        age: 60
    }
];

// silmukka tulostaa etu ja sukunimen.
for (var i = 0; i < persons.length; i++) {
    console.log(persons[i].firstName + " " + persons[i].lastName);
}






