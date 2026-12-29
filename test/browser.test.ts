import { expect, jest, test } from "@jest/globals";

test("the browser entry can log without loading Node file APIs", () => {
    jest.isolateModules(() => {
        const unavailable = () => { throw new Error("Node file API loaded in a browser"); };
        jest.doMock("fs", unavailable);
        jest.doMock("path", unavailable);
        const browser: typeof import("../src/browser") = require("../src/browser");
        expect(browser).not.toHaveProperty("FileSystemLogAppender");
        expect(browser).not.toHaveProperty("RotatingFileSystemLogAppender");
        const info = jest.spyOn(console, "info").mockImplementation(() => {});
        try {
            browser.Log.info("Ready");
            expect(info).toHaveBeenCalledWith(expect.stringContaining("Ready"));
        } finally {
            info.mockRestore();
        }
    });
});
