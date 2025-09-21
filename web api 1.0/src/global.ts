
var CryptoJS = require("crypto-js");
const fs = require('fs');


export function isWhereIncluded(sql: String) {
    try {
        if (sql.toLocaleLowerCase().includes("where")) {
            sql += " AND "
        } else {
            sql += " Where "
        }
        return sql
    } catch (e) {
        return "";
    }
}

export function encryptDecryptPassword(password: any, isEnc: boolean) {
    try {
        var key = CryptoJS.enc.Hex.parse("P94DIUA3KQ0CL1ZOW6RHFG2MV5JNB8Y7");;
        var iv = CryptoJS.enc.Hex.parse("101112131415161718191a1b1c1d1e1f");

        if (isEnc) {
            // return CryptoJS.AES.encrypt(password, key).toString()
            var a = CryptoJS.AES.encrypt(password, key, { iv: iv });
            return a.toString()
        } else {
            var bytes = CryptoJS.AES.decrypt(password, key, { iv: iv });
            return bytes.toString(CryptoJS.enc.Utf8)
        }
    } catch (e) {
        return null;
        console.log(e)
    }
}

// export async function generatePdf(htmlContent: any) {
//     try {
//         // var result;
//         // let options = { format: 'A4' };
//         // let file = { content: htmlContent };
//         // await html_to_pdf.generatePdf(file, options).then((pdfBuffer: any) => {
//         //     // console.log("PDF Buffer:-", pdfBuffer);
//         //     result = pdfBuffer
//         //   });
//         //   return result;

//         let dir = './temp';
//         if (!fs.existsSync(dir)) {
//             fs.mkdirSync(dir);
//         }

//         const browser = await puppeteer.launch();
//         const page = await browser.newPage();
//         await page.setContent(htmlContent);
//         await page.pdf({ path: `${dir}/doc.pdf`, format: 'A4' });
//         await browser.close();
//         return fs.readFileSync(`${dir}/doc.pdf`);

//     } catch (e) {
//         console.log(e)
//         return null;
//     }
// }
