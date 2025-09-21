
const fs = require('fs');

export async function storeProductImage(fileBuffer: any, businessId: number, productId: number) {

    try {
        let dir = './content';
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir);
        }

        dir = './content/businessProductData';
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir);
        }

        dir = './content/businessProductData/' + businessId.toString();
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir);
        }


        dir = './content/businessProductData/' + businessId.toString()
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir);
        }

        dir = './content/businessProductData/' + businessId.toString() + '/' + productId.toString()
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir);
        }

        dir = './content/businessProductData/' + businessId.toString() + '/' + productId.toString() + '/pictures/';
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir);
        }

        var filename = Date.now() + '.png';
        await fs.writeFile(dir + filename, fileBuffer, (err: any) => {
            if (err) {
                console.log('Files not saved: Error: ' + err);
                return ''
            } else {
                console.log('Files saved sucessfully');
                return;
            };
        });
        var path = dir;
        path += filename;

        return path.substring(2);
    } catch (error: any) {
        return "";
    }
}


export async function storeImage(fileBuffer: any, businessId: number, callingId: number, isPdf: any) {

    try {
        let dir = './content';
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir);
        }

        dir = './content/userData';
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir);
        }

        dir = './content/userData/' + businessId.toString();
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir);
        }

        if (callingId == 1) {
            dir = './content/userData/' + businessId.toString() + '/accounts';
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
            }

            dir = './content/userData/' + businessId.toString() + '/accounts/profilePics/';
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
            }
        } else if (callingId == 2) {
            dir = './content/userData/' + businessId.toString() + '/products';
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
            }

            dir = './content/userData/' + businessId.toString() + '/products/pictures/';
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
            }
        } else if (callingId == 3) {
            dir = './content/userData/' + businessId.toString() + '/saleQuotes';
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
            }

            dir = './content/userData/' + businessId.toString() + '/saleQuotes/docs/';
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
            }
        } else if (callingId == 4) {
            dir = './content/userData/' + businessId.toString() + '/saleOrders';
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
            }

            dir = './content/userData/' + businessId.toString() + '/saleOrders/docs/';
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
            }
        } else if (callingId == 5) {
            dir = './content/userData/' + businessId.toString() + '/saleInvoices';
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
            }

            dir = './content/userData/' + businessId.toString() + '/saleInvoices/docs/';
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
            }
        } else if (callingId == 6) {
            dir = './content/userData/' + businessId.toString() + '/purchaseInvoices';
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
            }

            dir = './content/userData/' + businessId.toString() + '/purchaseInvoices/docs/';
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
            }
        } else if (callingId == 7) {
            dir = './content/userData/' + businessId.toString() + '/businessLogo/';
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
            }
        }
        else if (callingId == 8) {
            dir = './content/businessData/' + businessId.toString() + '/appLogo/';
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
            }
        }
        var filename = Date.now() + '.png';
        if (isPdf) {
            filename = Date.now() + '.pdf';
        }
        await fs.writeFile(dir + filename, fileBuffer, (err: any) => {
            if (err) {
                console.log('Files not saved: Error: ' + err);
                return ''
            } else {
                console.log('Files saved sucessfully');
                return;
            };
        });
        var path = dir;
        path += filename;

        return path.substring(2);
    } catch (error: any) {
        return "";
    }
}

export async function storeSystemImage(fileBuffer: any, callingId: number, isPdf: any) {
    try {
        let dir = './content';
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir);
        }

        dir = './content/systemData';
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir);
        }

        if (callingId == 1) {
            dir = './content/systemData/blogImages/';
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
            }
        }

        if (callingId == 2) {
            dir = './content/systemData/supportArticleImages/';
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
            }
        }

        if (callingId == 3) {
            dir = './content/systemData/featureImages/';
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
            }
        }

        if (callingId == 4) {
            dir = './content/systemData/featureCategoryImages/';
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
            }
        }

        var filename = Date.now() + '.png';
        if (isPdf) {
            filename = Date.now() + '.pdf';
        }
        await fs.writeFile(dir + filename, fileBuffer, (err: any) => {
            if (err) {
                console.log('Files not saved: Error: ' + err);
                return ''
            } else {
                console.log('Files saved sucessfully');
                return;
            };
        });
        var path = dir;
        path += filename;

        return path.substring(2);
    } catch (error: any) {
        return "";
    }
}

export async function storeTicketAttachment(fileBuffer: any, fileType: string, ticketId: number, callingId: number) {
    try {
        let dir = './content';
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir);
        }

        dir = './content/systemData';
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir);
        }

        if (callingId == 1) {
            dir = './content/systemData/ticketAttachments/';
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
            }

            dir = `./content/systemData/ticketAttachments/${ticketId}/`;
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
            }
        } else if (callingId == 2) {
            dir = './content/systemData/ticketThreadAttachments/';
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
            }

            dir = `./content/systemData/ticketThreadAttachments/${ticketId}/`;
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
            }
        }

        var filename = Date.now() + `${fileType}`;
        await fs.writeFile(dir + filename, fileBuffer, (err: any) => {
            if (err) {
                console.log('Files not saved: Error: ' + err);
                return ''
            } else {
                console.log('Files saved sucessfully');
                return;
            };
        });
        var path = dir;
        path += filename;

        return path.substring(2);
    } catch (error: any) {
        return "";
    }
}

export async function deleteImage(path: string) {
    try {
        if (!path.startsWith('./content')) {
            path = './' + path
        }

        fs.rmSync(path, {
            force: true,
        });
    } catch (error: any) {
        console.log("Error while deleting image: " + error)
        return "";
    }
}


export async function getGeneratedByLogo(callingId: number) {
    try {
        var path = ""
        if (callingId == 1) {
            path = "./src/assets/images/generatedBy.png"
        } else {
            path = "./src/assets/images/app_logo.png"
        }
        const buffer = await fs.readFileASync(path);
        var encodedImage = buffer.toString('base64');
        return encodedImage;
    } catch (error: any) {
        console.log("Error: getGeneratedByLogo: " + error)
        return "";
    }
}

export async function getBusinessLogo() {
    try {
        const buffer = fs.readFileSync("./src/assets/images/logo.png");
        var encodedImage = buffer.toString('base64');
        return encodedImage;
    } catch (error: any) {
        console.log("Error: getBusinessLogo: " + error)
        return "";
    }
}


export async function checkAttachmentSizeIsValid(fileBuffer: any) {
    try {
        const bufferSizeInBytes = fileBuffer.length; // Size in bytes
        const bufferSizeInMB = bufferSizeInBytes / (1024 * 1024); // Convert bytes to MB
        return (bufferSizeInMB <= 2) // It should <= 2
    } catch (error: any) {
        console.log("Error: checkAttachmentSizeIsValid: " + error)
        return false;
    }
}

export async function checkProductImageSizeIsValid(fileBuffer: any) {
    try {
        const bufferSizeInBytes = fileBuffer.length; // Size in bytes
        const bufferSizeInMB = bufferSizeInBytes / 1024; // Convert bytes to KB
        return (bufferSizeInMB <= 2500) // It should <= 500
    } catch (error: any) {
        console.log("Error: checkProductImageSizeIsValid: " + error)
        return false;
    }
}