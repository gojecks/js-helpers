/**
 * 
 * @param {*} str 
 */
export default function(str) {
    return str.replace(/^([A-Z])|[\s-_](\w)/g, (_, p1, p2) => (p2 ? p2.toUpperCase() : p1.toLowerCase()));
}