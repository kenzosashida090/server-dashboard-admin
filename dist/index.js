"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const app_1 = require("./app");
const start = async () => {
    try {
        await mongoose_1.default.connect(process.env.MONGO_URL);
        console.log(' connected to mongodb');
        // User.insertMany(dataUser)
        const port = process.env.PORT || 3008;
        app_1.app.listen(port, () => {
            console.log("Listening on port", port);
        });
    }
    catch (error) {
        console.log(error, "Connet");
    }
};
start();
//# sourceMappingURL=index.js.map