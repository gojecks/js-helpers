/**
 * Function unSerialize
 * @param {*} par
 */
export default function(par) {
    if (!par || typeof par !== 'string')  return {};
    return par.split("&")
        .reduce(function(accum, val) {
            if (val) {
                var at = val.indexOf('=');
                var key = decode(at < 0 ? val : val.slice(0, at));
                var value = at < 0 ? undefined : val.slice(at + 1);
                accum[key] = value ? parseJSON(decode(value)) : value;
            }
            return accum;
        }, {});

    /**
     *
     * @param {*} str
     */
    function parseJSON(str) {
        try {
            str = JSON.parse(str);
        } catch (e) {}

        return str;
    }

    // query strings are written with encodeURIComponent; a malformed escape is kept as written
    function decode(str) {
        try {
            return decodeURIComponent(str);
        } catch (e) {
            return str;
        }
    }
}
