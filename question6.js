const myProfile = {
    name: "subomi",
    age: 20,
    country: "Nigeria",
    hobby: "Reading novels"
};

const displayProfile = (person) => {
    console.log(`${person.name} is ${person.age} years old, lives in ${person.country}, and enjoys ${person.hobby}.`);
};

// Call the function
displayProfile(myProfile);