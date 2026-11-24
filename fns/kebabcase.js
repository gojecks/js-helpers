export default function(str) {
    return (str || '').replace(/[A-Z]/g, (a, k, t) => ('-' != t[k - 1]) ? '-' + a.toLowerCase() : a.toLowerCase());
};