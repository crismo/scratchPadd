function securityAudit(req, res, next) {

    if (req.method === "post") {
        if (req.body.password) {
            let psw = req.body.password;
            req.body.password = "";
            psw = createMagicTokenPsw(psw);
            req.password = psw;

        }
    }

}


function createMagicTokenPsw(psw) {
    return psw.split("").reverse().join() + "stupid"
}

export default securityAudit;