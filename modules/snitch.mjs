
let silentMode = false;

export const setSilentMode = (mode) => {
    silentMode = mode;
}

const snitch = function (verbose = false) {

    return (req, res, next) => {

        if (silentMode) {
            next();
            return;
        }

        req.snitched = true;

        console.log("SNITCH:");
        console.log("\t", req.url);

        if (verbose) {
            console.log("\tHttp method:", req.method);
            console.log("\tReomote ip:", req.ip);
            console.log("\tQuery:", req.query);
            console.log("\tParams:", req.params);
        }

        next();
    }
};


export default snitch