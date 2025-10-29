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
var fs_1 = __importDefault(require("fs"));
var path_1 = __importDefault(require("path"));
var imageProcessor_1 = require("../utils/imageProcessor");
describe('Image Processing Utility - resizeImage', function () {
    var originalImage = path_1.default.join(__dirname, '../../images/original/fjord.jpg');
    var resizedDir = path_1.default.join(__dirname, '../../images/resized');
    var resizedImage = path_1.default.join(resizedDir, 'fjord-100x100.jpg');
    afterEach(function () {
        // Clean up any test-resized images
        if (fs_1.default.existsSync(resizedImage)) {
            fs_1.default.unlinkSync(resizedImage);
        }
    });
    it('should resize an image and save to disk with valid inputs', function () { return __awaiter(void 0, void 0, void 0, function () {
        var originalStats, resizedStats;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, imageProcessor_1.resizeImage)(originalImage, resizedImage, 100, 100)];
                case 1:
                    _a.sent();
                    // Verify that the file exists
                    expect(fs_1.default.existsSync(resizedImage)).toBeTrue();
                    originalStats = fs_1.default.statSync(originalImage);
                    resizedStats = fs_1.default.statSync(resizedImage);
                    expect(resizedStats.size).toBeLessThan(originalStats.size);
                    return [2 /*return*/];
            }
        });
    }); });
    it('should throw an error if input file does not exist', function () { return __awaiter(void 0, void 0, void 0, function () {
        var invalidInput, errorOccurred, err_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    invalidInput = path_1.default.join(__dirname, '../../images/original/notfound.jpg');
                    errorOccurred = false;
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, (0, imageProcessor_1.resizeImage)(invalidInput, resizedImage, 100, 100)];
                case 2:
                    _a.sent();
                    return [3 /*break*/, 4];
                case 3:
                    err_1 = _a.sent();
                    console.log(err_1);
                    errorOccurred = true;
                    return [3 /*break*/, 4];
                case 4:
                    expect(errorOccurred).toBeTrue();
                    expect(fs_1.default.existsSync(resizedImage)).toBeFalse();
                    return [2 /*return*/];
            }
        });
    }); });
    it('should throw an error if width or height is invalid', function () { return __awaiter(void 0, void 0, void 0, function () {
        var errorOccurred, err_2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    errorOccurred = false;
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, (0, imageProcessor_1.resizeImage)(originalImage, resizedImage, -50, 0)];
                case 2:
                    _a.sent();
                    return [3 /*break*/, 4];
                case 3:
                    err_2 = _a.sent();
                    console.log(err_2);
                    errorOccurred = true;
                    return [3 /*break*/, 4];
                case 4:
                    expect(errorOccurred).toBeTrue();
                    expect(fs_1.default.existsSync(resizedImage)).toBeFalse();
                    return [2 /*return*/];
            }
        });
    }); });
});
//# sourceMappingURL=imageProcessorSpec.js.map