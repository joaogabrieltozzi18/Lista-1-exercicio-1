const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator");

router.get("/", (req, res) => {
    res.render("pages/index", {
        erros: null,
        resultado: null,
        valores: { idade: "" }
    });
});

router.post(
    "/classificar",

   
    body("idade")
        .isInt({ min: 5, max: 100 })
        .withMessage("Digite um número entre 5 e 100 anos."),

    (req, res) => {

      
        const errors = validationResult(req);

       
        if (!errors.isEmpty()) {

            return res.render("pages/index", {
                erros: errors,
                resultado: null,
                valores: req.body
            });
        }

        let idade = parseInt(req.body.idade);

        let categoria = "";

        
        if (idade >= 5 && idade <= 7) {
            categoria = "Infantil A";

        } else if (idade >= 8 && idade <= 10) {
            categoria = "Infantil B";

        } else if (idade >= 11 && idade <= 13) {
            categoria = "Juvenil A";

        } else if (idade >= 14 && idade <= 17) {
            categoria = "Juvenil B";

        } else if (idade >= 18) {
            categoria = "Senior";

        } else {
            categoria = "Não classificada";
        }

        let objJson = {
            categoria: categoria
        };

        return res.render("pages/index", {
            erros: null,
            resultado: objJson,
            valores: req.body
        });
    }
);

module.exports = router;