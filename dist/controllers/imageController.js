"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.processImage = void 0;
var path_1 = __importDefault(require("path"));
var fs_1 = __importDefault(require("fs"));
var imageProcessor_1 = require("../utils/imageProcessor");
var processImage = function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, filename, width, height, widthStr, heightStr, widthNum, heightNum, safeFilename, originalPath, resizedPath, err_1;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 3]);
                _a = req.query, filename = _a.filename, width = _a.width, height = _a.height;
                // Check for missing parameters
                if (!filename) {
                    return [2 /*return*/, res.status(400).json({ error: 'Missing filename parameter' })];
                }
                if (!width || !height) {
                    return [2 /*return*/, res.status(400).json({ error: 'Missing width or height parameter' })];
                }
                widthStr = width;
                heightStr = height;
                widthNum = Number(widthStr);
                heightNum = Number(heightStr);
                // 1. Must be numbers
                if (isNaN(widthNum) || isNaN(heightNum)) {
                    return [2 /*return*/, res.status(400).json({ error: 'Width and height must be valid numbers' })];
                }
                // 2. Must be positive numbers > 0
                if (widthNum <= 0 || heightNum <= 0) {
                    return [2 /*return*/, res
                            .status(400)
                            .json({ error: 'Width and height must be positive numbers greater than zero' })];
                }
                // 3. Must contain digits only (to catch cases like 500f, 20a, etc.)
                if (!/^\d+$/.test(widthStr) || !/^\d+$/.test(heightStr)) {
                    return [2 /*return*/, res.status(400).json({ error: 'Width and height must contain digits only' })];
                }
                safeFilename = path_1.default.basename(filename, '.jpg') + '.jpg';
                originalPath = path_1.default.join(__dirname, '../../images/original', safeFilename);
                resizedPath = path_1.default.join(__dirname, '../../images/resized', "".concat(path_1.default.parse(safeFilename).name, "-").concat(widthNum, "x").concat(heightNum, ".jpg"));
                // Check original image if it exists
                if (!fs_1.default.existsSync(originalPath)) {
                    return [2 /*return*/, res.status(404).json({ error: 'Original image not found' })];
                }
                // Serve cached image if it exists
                if (fs_1.default.existsSync(resizedPath)) {
                    return [2 /*return*/, res.sendFile(resizedPath)];
                }
                // Resize and cache
                return [4 /*yield*/, (0, imageProcessor_1.resizeImage)(originalPath, resizedPath, widthNum, heightNum)];
            case 1:
                // Resize and cache
                _b.sent();
                res.sendFile(resizedPath);
                return [3 /*break*/, 3];
            case 2:
                err_1 = _b.sent();
                console.error(err_1);
                // Generic server error
                res.status(500).json({ error: 'Internal server error' });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.processImage = processImage;
//# sourceMappingURL=imageController.js.map