"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = __importDefault(require("express"));
var imageRoutes_1 = __importDefault(require("./routes/imageRoutes"));
var app = (0, express_1.default)();
var PORT = 3000;
app.use('/images', imageRoutes_1.default);
app.listen(PORT, function () {
    console.log("Server running at http://localhost:".concat(PORT));
});
//# sourceMappingURL=index.js.map