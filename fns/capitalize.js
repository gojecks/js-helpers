/**
 * @param {*} txt 
 * @returns 
 */
export default function (txt) {
    return (txt && (txt.charAt(0).toUpperCase() + txt.substr(1)) || '');
}