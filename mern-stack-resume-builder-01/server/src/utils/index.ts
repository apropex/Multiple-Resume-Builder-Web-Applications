//

import mongoose from "mongoose";

export const mthd = {
  /* -----------------------------------
   * 🔤 STRING UTILITIES
   * ----------------------------------- */
  str: {
    join: (...params: (string | number)[]): string => params.filter(Boolean).join(""),

    capitalize: (str: string): string =>
      str ? str.charAt(0).toUpperCase() + str.slice(1) : "",

    toSlug: (str: string): string =>
      str
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, ""),

    truncate: (text: string, length: number): string =>
      text.length > length ? text.slice(0, length) + "..." : text,

    toBool: (val: any): boolean => {
      if (typeof val === "boolean") return val;
      if (typeof val === "string")
        return ["true", "1", "yes", "on"].includes(val.toLowerCase());
      if (typeof val === "number") return val === 1;
      return false;
    },

    random: (length: number = 8): string => {
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
      return Array.from({ length })
        .map(() => chars.charAt(Math.floor(Math.random() * chars.length)))
        .join("");
    },
  },

  /* -----------------------------------
   * 🔢 NUMBER UTILITIES
   * ----------------------------------- */
  num: {
    clamp: (num: number, min: number, max: number) => Math.min(Math.max(num, min), max),

    randomInt: (min: number, max: number) =>
      Math.floor(Math.random() * (max - min + 1)) + min,

    isNumeric: (val: any): boolean =>
      typeof val === "number" && !isNaN(val) && isFinite(val),
  },

  /* -----------------------------------
   * 🧩 OBJECT UTILITIES
   * ----------------------------------- */
  obj: {
    isEmpty: (obj: any): boolean =>
      obj &&
      typeof obj === "object" &&
      Object.keys(obj).length === 0 &&
      obj.constructor === Object,

    deepClone: <T>(obj: T): T => structuredClone(obj),

    pick: <T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> => {
      return keys.reduce(
        (acc, key) => {
          if (key in obj) acc[key] = obj[key];
          return acc;
        },
        {} as Pick<T, K>,
      );
    },

    omit: <T extends object, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> => {
      const clone = { ...obj };
      keys.forEach((key) => delete clone[key]);
      return clone;
    },
  },

  /* -----------------------------------
   * 📚 ARRAY UTILITIES
   * ----------------------------------- */
  arr: {
    unique: <T>(arr: T[]): T[] => [...new Set(arr)],

    chunk: <T>(arr: T[], size: number): T[][] => {
      const result: T[][] = [];
      for (let i = 0; i < arr.length; i += size) result.push(arr.slice(i, i + size));
      return result;
    },

    flatten: <T>(arr: any[]): T[] => arr.flat(Infinity) as T[],

    removeFalsy: <T>(arr: T[]): T[] => arr.filter(Boolean),
  },

  /* -----------------------------------
   * ⏰ TIME UTILITIES
   * ----------------------------------- */
  time: {
    format: (date: Date | string): string => {
      const d = new Date(date);
      const pad = (n: number) => n.toString().padStart(2, "0");
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(
        d.getHours(),
      )}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    },

    now: (): string => new Date().toISOString(),

    sleep: (ms: number): Promise<void> =>
      new Promise((resolve) => setTimeout(resolve, ms)),

    diffInDays: (a: Date | string, b: Date | string): number => {
      const diff =
        Math.abs(new Date(a).getTime() - new Date(b).getTime()) / (1000 * 60 * 60 * 24);
      return Math.floor(diff);
    },
  },

  /* -----------------------------------
   * 📁 FILE UTILITIES
   * ----------------------------------- */
  file: {
    getExt: (filename: string): string => filename.split(".").pop()?.toLowerCase() ?? "",

    getName: (filename: string): string => filename.replace(/\.[^/.]+$/, ""),

    isImage: (filename: string): boolean =>
      /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(filename),

    isVideo: (filename: string): boolean => /\.(mp4|mkv|mov|avi|webm)$/i.test(filename),

    isPDF: (filename: string): boolean => /\.pdf$/i.test(filename),
  },

  /* -----------------------------------
   * 🍃 MONGO UTILITIES
   * ----------------------------------- */
  mongo: {
    isId: (id: string): boolean => mongoose.Types.ObjectId.isValid(id),

    toId: (id: string | mongoose.Types.ObjectId) => {
      if (id instanceof mongoose.Types.ObjectId) return id;
      if (typeof id === "string" && mongoose.Types.ObjectId.isValid(id))
        return new mongoose.Types.ObjectId(id);
      throw new Error("Invalid MongoDB ObjectId");
    },

    toIdSafe: (id: string | mongoose.Types.ObjectId | null | undefined) => {
      if (id instanceof mongoose.Types.ObjectId) return id;
      if (typeof id === "string" && mongoose.Types.ObjectId.isValid(id))
        return new mongoose.Types.ObjectId(id);
      return null;
    },
  },

  /* -----------------------------------
   * ⚙️ MISC (GENERAL) UTILITIES
   * ----------------------------------- */
  misc: {
    safeJSONParse: <T>(str: string, fallback: T): T => {
      try {
        return JSON.parse(str) as T;
      } catch {
        return fallback;
      }
    },

    safeValue: <T>(val: T | null | undefined, fallback: T): T => val ?? fallback,

    uuid: (): string =>
      "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        const v = c === "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      }),

    retry: async <T>(fn: () => Promise<T>, retries = 3, delay = 500): Promise<T> => {
      let lastError;
      for (let i = 0; i < retries; i++) {
        try {
          return await fn();
        } catch (err) {
          lastError = err;
          await new Promise((r) => setTimeout(r, delay));
        }
      }
      throw lastError;
    },
  },
};

// ----

/*

⚡ Example Usage

import { mthd } from "@/utils/mthd";

// 🔤 String
console.log(mthd.str.capitalize("hello world"));
console.log(mthd.str.toSlug("Next JS 15 is awesome!"));

// 🔢 Number
console.log(mthd.num.randomInt(10, 100));

// 🧩 Object
console.log(mthd.obj.pick({ a: 1, b: 2, c: 3 }, ["a", "c"]));

// 📚 Array
console.log(mthd.arr.chunk([1, 2, 3, 4, 5], 2));

// ⏰ Time
console.log(mthd.time.format(new Date()));
await mthd.time.sleep(1000);

// 🍃 Mongo
console.log(mthd.mongo.toId("652f96c4521faadbd8eb43c4"));

// ⚙️ Misc
console.log(await mthd.misc.retry(async () => "ok", 3));
*/

/*

// src/types/mthd.d.ts

import mongoose from "mongoose";

export declare namespace mthd {
  // 🔤 STRING UTILITIES 
  namespace str {
    function join(...params: (string | number)[]): string;
    function capitalize(str: string): string;
    function toSlug(str: string): string;
    function truncate(text: string, length: number): string;
    function toBool(val: any): boolean;
    function random(length?: number): string;
  }

  // 🔢 NUMBER UTILITIES 
  namespace num {
    function clamp(num: number, min: number, max: number): number;
    function randomInt(min: number, max: number): number;
    function isNumeric(val: any): boolean;
  }

  // 🧩 OBJECT UTILITIES 
  namespace obj {
    function isEmpty(obj: any): boolean;
    function deepClone<T>(obj: T): T;
    function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K>;
    function omit<T extends object, K extends keyof T>(obj: T, keys: K[]): Omit<T, K>;
  }

  // 📚 ARRAY UTILITIES 
  namespace arr {
    function unique<T>(arr: T[]): T[];
    function chunk<T>(arr: T[], size: number): T[][];
    function flatten<T>(arr: any[]): T[];
    function removeFalsy<T>(arr: T[]): T[];
  }

  // ⏰ TIME UTILITIES 
  namespace time {
    function format(date: Date | string): string;
    function now(): string;
    function sleep(ms: number): Promise<void>;
    function diffInDays(a: Date | string, b: Date | string): number;
  }

  // 📁 FILE UTILITIES 
  namespace file {
    function getExt(filename: string): string;
    function getName(filename: string): string;
    function isImage(filename: string): boolean;
    function isVideo(filename: string): boolean;
    function isPDF(filename: string): boolean;
  }

  // 🍃 MONGO UTILITIES 
  namespace mongo {
    function isId(id: string): boolean;
    function toId(id: string | mongoose.Types.ObjectId): mongoose.Types.ObjectId;
    function toIdSafe(id: string | mongoose.Types.ObjectId | null | undefined): mongoose.Types.ObjectId | null;
  }

  // ⚙️ MISC UTILITIES 
  namespace misc {
    function safeJSONParse<T>(str: string, fallback: T): T;
    function safeValue<T>(val: T | null | undefined, fallback: T): T;
    function uuid(): string;
    function retry<T>(fn: () => Promise<T>, retries?: number, delay?: number): Promise<T>;
  }
}

*/

// ===

/*

// tsconfig.json

{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    },
    "typeRoots": ["./node_modules/@types", "./src/types"]
  }
}

*/
