function formatName(firstname, lastname) {
    const cleanfirst = firstname.trim();
    const cleanlast = lastname.trim();
    return `${cleanfirst} ${cleanlast}`;
}

const result = formatName("  subomi  ", " salami ");
console.log(result);