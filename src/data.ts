/**
 * @file src/data.ts
 * Tables for the Bnlang extension: keywords (English, Bangla, roman typing),
 * types, and the most used library names with their Bangla names (`@alias`).
 * Keep in step with bnl's src/compiler/lex/token.bnl and the library's `@alias` names.
 */

export interface Keyword {
    en: string;        // "" when there is only a Bangla spelling
    bn: string;
    roman: string[];   // roman spellings that suggest the Bangla word
    doc: string;
}

export const KEYWORDS: Keyword[] = [
    { en: "function",  bn: "ফাংশন",        roman: ["fangshon", "function"], doc: "Defines a function." },
    { en: "let",       bn: "ধরি",          roman: ["dhori"], doc: "A variable that cannot change." },
    { en: "var",       bn: "চলক",          roman: ["cholok"], doc: "A variable that can change." },
    { en: "const",     bn: "ধ্রুবক",        roman: ["dhrubok"], doc: "A constant, known when compiling." },
    { en: "static",    bn: "স্থির",         roman: ["sthir"], doc: "A variable of the whole program." },
    { en: "struct",    bn: "গঠন",          roman: ["gothon"], doc: "Defines a struct." },
    { en: "enum",      bn: "গণন",          roman: ["gonon"], doc: "Defines an enum." },
    { en: "interface", bn: "ইন্টারফেস",     roman: ["interfes"], doc: "Defines an interface." },
    { en: "implement", bn: "প্রয়োগ",        roman: ["proyog"], doc: "Implements an interface for a type (`implement Show for Point`), or adds methods to a type (`implement Point { ... }`)." },
    { en: "type",      bn: "প্রকার",        roman: ["prokar"], doc: "Another name for a type: `type Count = u32`." },
    { en: "public",    bn: "প্রকাশ্য",      roman: ["prokashyo"], doc: "Visible to other files." },
    { en: "import",    bn: "আমদানি",       roman: ["amdani"], doc: "Uses another module: `import std.fs`." },
    { en: "if",        bn: "যদি",          roman: ["jodi"], doc: "Runs a block when a condition holds." },
    { en: "else",      bn: "নাহলে",        roman: ["nahole"], doc: "The other branch of `if`." },
    { en: "match",     bn: "মিল",          roman: ["mil"], doc: "Chooses by pattern." },
    { en: "for",       bn: "প্রতি",         roman: ["proti"], doc: "A loop over a range or items." },
    { en: "",          bn: "জন্য",         roman: ["jonno"], doc: "The `for` of `implement Show for Point` (loops use `প্রতি`)." },
    { en: "in",        bn: "মধ্যে",         roman: ["moddhe"], doc: "`for x in items`." },
    { en: "while",     bn: "যতক্ষণ",        roman: ["jotokkhon"], doc: "A loop while a condition holds." },
    { en: "break",     bn: "থামুন",         roman: ["thamun"], doc: "Leaves a loop." },
    { en: "continue",  bn: "চলুন",          roman: ["cholun"], doc: "Goes to the next round of a loop." },
    { en: "return",    bn: "ফেরত",         roman: ["ferot"], doc: "Returns from a function." },
    { en: "or",        bn: "অথবা",          roman: ["othoba"], doc: "Handles an error here: `f() or err { ... }` (`f()?` passes it up)." },
    { en: "true",      bn: "সত্য",          roman: ["sotto"], doc: "" },
    { en: "false",     bn: "মিথ্যা",         roman: ["mittha"], doc: "" },
    { en: "null",      bn: "নাল",          roman: ["nal"], doc: "No value (`T?`)." },
    { en: "mut",       bn: "পরিবর্তনশীল",   roman: ["poriborton"], doc: "Can be changed: `&mut x`, `mut self`." },
    { en: "move",      bn: "সরান",          roman: ["soran"], doc: "A closure that takes what it uses." },
    { en: "self",      bn: "নিজ",           roman: ["nij"], doc: "The value a method is called on." },
    { en: "Self",      bn: "নিজধরন",       roman: ["nijdhoron"], doc: "The type being defined." },
    { en: "super",     bn: "উপরের",         roman: ["uporer"], doc: "Reserved for later." },
    { en: "as",        bn: "যেমন",          roman: ["jemon"], doc: "Converts a number, or renames an import." },
    { en: "unsafe",    bn: "অনিরাপদ",       roman: ["oniropod"], doc: "Code the compiler cannot check." },
    { en: "extern",    bn: "বাহ্যিক",        roman: ["bahyik"], doc: "A C function: `extern \"C\" function`." },
    { en: "where",     bn: "যেখানে",        roman: ["jekhane"], doc: "Reserved for later." },
    { en: "async",     bn: "অসমলয়",        roman: ["osomoloy"], doc: "A function that can wait: callers get a `Future`." },
    { en: "await",     bn: "অপেক্ষা",        roman: ["opekkha"], doc: "Waits for a `Future` (in an async function)." },
];

export const TYPES = [
    "i8", "i16", "i32", "i64", "i128", "isize", "int",
    "u8", "u16", "u32", "u64", "u128", "usize", "uint", "byte",
    "f32", "f64", "float", "bool", "char", "str", "string", "never",
];

export interface Name {
    en: string;
    bn?: string;       // the Bangla name (`@alias`)
    roman?: string[];
    sig: string;       // shown in the suggestion and on hover
    doc: string;
    snippet?: string;  // what is inserted after the name, e.g. "(${1:text})"
}

// Functions you can call without importing.
export const GLOBALS: Name[] = [
    { en: "print", bn: "লিখুন", roman: ["likhun"], sig: "print(text: &str)", doc: "Prints text.", snippet: "(${1})" },
    { en: "println", bn: "লাইনলিখুন", roman: ["linelikhun"], sig: "println(text: &str)", doc: "Prints text and a line break. `{x}` in the text puts a value in.", snippet: "(\"${1}\")" },
    { en: "eprint", bn: "ত্রুটিলিখুন", roman: ["trutilikhun"], sig: "eprint(text: &str)", doc: "Prints to standard error.", snippet: "(${1})" },
    { en: "eprintln", bn: "ত্রুটিলাইনলিখুন", roman: ["trutilinelikhun"], sig: "eprintln(text: &str)", doc: "Prints to standard error, with a line break.", snippet: "(\"${1}\")" },
    { en: "panic", bn: "আতঙ্ক", roman: ["atonko"], sig: "panic(message: &str): never", doc: "Stops the program (a bug, not an expected error).", snippet: "(\"${1}\")" },
    { en: "error", bn: "ব্যর্থ", roman: ["byertho"], sig: "error(value): never", doc: "In `return error(...)`: fails with this error (text makes an `Error`).", snippet: "(\"${1}\")" },
    { en: "flush", bn: "খালিকরুন", roman: ["khalikorun"], sig: "flush()", doc: "Sends what was printed so far (output to a file or pipe is kept and sent in large parts).", snippet: "()" },
    { en: "assert", bn: "নিশ্চিতকরুন", roman: ["nischitkorun"], sig: "assert(condition: bool)", doc: "Stops the program when the condition is false.", snippet: "(${1})" },
];

// Types you can name without importing (`Error`) or after importing them.
export const TYPE_NAMES: Name[] = [
    { en: "Error", bn: "ত্রুটি", roman: ["truti"], sig: "struct Error { message, kind }", doc: "The standard error: `return error(\"...\")` makes one." },
    { en: "List", bn: "তালিকা", roman: ["talika"], sig: "struct List[T]", doc: "A growable list, in every program (no import needed)." },
    { en: "Map", bn: "অভিধান", roman: ["obhidhan", "ovidhan"], sig: "struct Map[K, V]", doc: "A hash map, in every program (no import needed)." },
    { en: "Future", sig: "struct Future[T]", doc: "What calling an `async function` gives; `await` it." },
];

// Methods, suggested after `.` (the extension does not know types, so all are offered).
export const METHODS: Name[] = [
    { en: "new", bn: "নতুন", roman: ["notun"], sig: "new()", doc: "A new, empty value (string, List, Map, Error.new(message)).", snippet: "()" },
    { en: "from", bn: "থেকে", roman: ["theke"], sig: "string.from(text: &str): string", doc: "A string with this text.", snippet: "(\"${1}\")" },
    { en: "text", bn: "লেখা", roman: ["lekha"], sig: "text(self): &str", doc: "The string's text.", snippet: "()" },
    { en: "len", bn: "দৈর্ঘ্য", roman: ["doirgho"], sig: "len(self): usize", doc: "How many bytes / items.", snippet: "()" },
    { en: "isEmpty", bn: "খালি", roman: ["khali"], sig: "isEmpty(self): bool", doc: "True when there is nothing in it.", snippet: "()" },
    { en: "push", bn: "যোগ", roman: ["jog"], sig: "push(mut self, x)", doc: "Adds text to a string, or an item to the end of a list.", snippet: "(${1})" },
    { en: "pop", bn: "শেষগ্রহণ", roman: ["sheshgrohon"], sig: "pop(mut self): T?", doc: "Takes the last item of a list.", snippet: "()" },
    { en: "get", bn: "গ্রহণ", roman: ["grohon"], sig: "get(self, key): T?", doc: "The item, or null when there is none.", snippet: "(${1})" },
    { en: "at", bn: "ঘরে", roman: ["ghore"], sig: "at(self, key): T", doc: "The item (panics when there is none).", snippet: "(${1})" },
    { en: "set", bn: "রাখুন", roman: ["rakhun"], sig: "set(mut self, key, value)", doc: "Sets an item of a list or map.", snippet: "(${1}, ${2})" },
    { en: "insert", bn: "সংযোজন", roman: ["shongjojon"], sig: "insert(mut self, index: usize, item: T)", doc: "Puts an item into a list at a position.", snippet: "(${1}, ${2})" },
    { en: "remove", bn: "মুছুন", roman: ["muchun"], sig: "remove(mut self, key)", doc: "Takes an item out of a list or map.", snippet: "(${1})" },
    { en: "has", bn: "আছে", roman: ["ache"], sig: "has(self, key: K): bool", doc: "True when the map has this key.", snippet: "(${1})" },
    { en: "keys", bn: "চাবিগুলো", roman: ["chabigulo"], sig: "keys(self): List[K]", doc: "The map's keys.", snippet: "()" },
    { en: "values", bn: "মানগুলো", roman: ["mangulo"], sig: "values(self): List[V]", doc: "The map's values.", snippet: "()" },
    { en: "items", bn: "উপাদান", roman: ["upadan"], sig: "items(self): &[]T", doc: "The list's items as a slice (`for x in list` needs no `.items()`).", snippet: "()" },
    { en: "first", sig: "first(self): T?", doc: "The first item of a list, or null.", snippet: "()" },
    { en: "last", sig: "last(self): T?", doc: "The last item of a list, or null.", snippet: "()" },
    { en: "pushAll", sig: "pushAll(mut self, items: &[]T)", doc: "Adds these items to the end of a list.", snippet: "(${1})" },
    { en: "sort", bn: "সাজান", roman: ["sajan"], sig: "sort(mut self)", doc: "Sorts a list, smallest first.", snippet: "()" },
    { en: "sortBy", sig: "sortBy(mut self, before: function(&T, &T): bool)", doc: "Sorts a list: `before(a, b)` is true when a comes first.", snippet: "(${1})" },
    { en: "contains", bn: "আছে", roman: ["ache"], sig: "contains(self, item): bool", doc: "True when a list has this item, or a text has this part.", snippet: "(${1})" },
    { en: "indexOf", bn: "অবস্থান", roman: ["obosthan"], sig: "indexOf(self, item: &T): usize?", doc: "Where the item first is in a list, or null.", snippet: "(${1})" },
    { en: "reverse", bn: "উল্টান", roman: ["ultan"], sig: "reverse(mut self)", doc: "Puts a list's items in the opposite order.", snippet: "()" },
    { en: "getOr", sig: "getOr(self, key: K, default: V): V", doc: "A map's value for the key, or `default`.", snippet: "(${1}, ${2})" },
    { en: "trim", sig: "trim(self): &str", doc: "The text without spaces at both ends.", snippet: "()" },
    { en: "trimStart", sig: "trimStart(self): &str", doc: "The text without spaces at its start.", snippet: "()" },
    { en: "trimEnd", sig: "trimEnd(self): &str", doc: "The text without spaces at its end.", snippet: "()" },
    { en: "split", sig: "split(self, separator: &str): List[&str]", doc: "The parts between separators.", snippet: "(\"${1:,}\")" },
    { en: "lines", sig: "lines(self): List[&str]", doc: "The text's lines.", snippet: "()" },
    { en: "words", sig: "words(self): List[&str]", doc: "The parts between spaces, tabs and line breaks.", snippet: "()" },
    { en: "startsWith", sig: "startsWith(self, prefix: &str): bool", doc: "", snippet: "(\"${1}\")" },
    { en: "endsWith", sig: "endsWith(self, suffix: &str): bool", doc: "", snippet: "(\"${1}\")" },
    { en: "find", sig: "find(self, part: &str): usize?", doc: "Where the part first is in the text, or null.", snippet: "(\"${1}\")" },
    { en: "findLast", sig: "findLast(self, part: &str): usize?", doc: "Where the part last is in the text, or null.", snippet: "(\"${1}\")" },
    { en: "count", sig: "count(self, part: &str): usize", doc: "How many times the part is in the text (not overlapping).", snippet: "(\"${1}\")" },
    { en: "replace", sig: "replace(self, from: &str, to: &str): string", doc: "", snippet: "(\"${1}\", \"${2}\")" },
    { en: "repeat", sig: "repeat(self, times: usize): string", doc: "The text this many times.", snippet: "(${1})" },
    { en: "toLower", sig: "toLower(self): string", doc: "", snippet: "()" },
    { en: "toUpper", sig: "toUpper(self): string", doc: "", snippet: "()" },
    { en: "parseInt", sig: "parseInt(self): i64?", doc: "The whole number in the text, or null.", snippet: "()" },
    { en: "parseFloat", sig: "parseFloat(self): f64?", doc: "The number in the text, or null.", snippet: "()" },
    { en: "chars", sig: "chars(self): Iter[char]", doc: "The text's characters: `for c in s.chars()`.", snippet: "()" },
    { en: "charCount", sig: "charCount(self): usize", doc: "How many characters (not bytes).", snippet: "()" },
    { en: "or", sig: "or(self, value: T): T", doc: "On a `T!` or `T?`: the value, or `value` if it failed or is null (worked out only then).", snippet: "(${1})" },
    { en: "context", sig: "context(self, text: &str): T!", doc: "On a `T!`: if it failed, the same error with its message after `text: `.", snippet: "(\"${1}\")" },
    { en: "clear", bn: "পরিষ্কার", roman: ["porishkar"], sig: "clear(mut self)", doc: "Removes everything.", snippet: "()" },
    { en: "copy", bn: "অনুলিপি", roman: ["onulipi"], sig: "copy(self): string", doc: "A copy of the string.", snippet: "()" },
    { en: "message", bn: "বার্তা", roman: ["barta"], sig: "message: string", doc: "An error's message." },
];

// Functions of modules, suggested after `module.`.
export const MODULES: Record<string, Name[]> = {
    text: [
        { en: "trim", bn: "ছাঁটাই", roman: ["chatai"], sig: "trim(text: &str): &str", doc: "Without spaces at both ends.", snippet: "(${1})" },
        { en: "split", bn: "ভাগ", roman: ["bhag"], sig: "split(text: &str, separator: &str): List[&str]", doc: "The parts between separators.", snippet: "(${1}, \"${2:,}\")" },
        { en: "contains", bn: "আছে", roman: ["ache"], sig: "contains(text: &str, pattern: &str): bool", doc: "", snippet: "(${1}, \"${2}\")" },
        { en: "startsWith", bn: "শুরুতে", roman: ["shurute"], sig: "startsWith(text: &str, prefix: &str): bool", doc: "", snippet: "(${1}, \"${2}\")" },
        { en: "endsWith", bn: "শেষে", roman: ["sheshe"], sig: "endsWith(text: &str, suffix: &str): bool", doc: "", snippet: "(${1}, \"${2}\")" },
        { en: "find", bn: "খুঁজুন", roman: ["khujun"], sig: "find(text: &str, pattern: &str): usize?", doc: "Where the pattern first is.", snippet: "(${1}, \"${2}\")" },
        { en: "replace", bn: "বদল", roman: ["bodol"], sig: "replace(text: &str, from: &str, to: &str): string", doc: "", snippet: "(${1}, \"${2}\", \"${3}\")" },
        { en: "toUpper", bn: "বড়হাতের", roman: ["borohater"], sig: "toUpper(text: &str): string", doc: "", snippet: "(${1})" },
        { en: "toLower", bn: "ছোটহাতের", roman: ["chotohater"], sig: "toLower(text: &str): string", doc: "", snippet: "(${1})" },
        { en: "lines", bn: "লাইনগুলো", roman: ["linegulo"], sig: "lines(text: &str): List[&str]", doc: "", snippet: "(${1})" },
        { en: "words", sig: "words(text: &str): List[&str]", doc: "The parts between spaces, tabs and line breaks.", snippet: "(${1})" },
        { en: "join", sig: "join(parts: &[]&str, separator: &str): string", doc: "The parts with the separator between them.", snippet: "(${1}, \"${2:, }\")" },
        { en: "parseInt", sig: "parseInt(text: &str): i64?", doc: "A whole number written in decimal, or null.", snippet: "(${1})" },
        { en: "parseFloat", sig: "parseFloat(text: &str): f64?", doc: "A number, or null.", snippet: "(${1})" },
    ],
    fs: [
        { en: "readFile", bn: "ফাইলপড়ুন", roman: ["fileporun"], sig: "readFile(path: &str): string!", doc: "Reads a text file.", snippet: "(\"${1}\")" },
        { en: "readBytes", bn: "বাইটপড়ুন", roman: ["byteporun"], sig: "readBytes(path: &str): List[u8]!", doc: "", snippet: "(\"${1}\")" },
        { en: "writeFile", bn: "ফাইললিখুন", roman: ["filelikhun"], sig: "writeFile(path: &str, text: &str): !", doc: "Creates or replaces a file.", snippet: "(\"${1}\", ${2})" },
        { en: "writeBytes", sig: "writeBytes(path: &str, bytes: &[]u8): !", doc: "", snippet: "(\"${1}\", ${2})" },
        { en: "appendFile", bn: "ফাইলেযোগ", roman: ["filejog"], sig: "appendFile(path: &str, text: &str): !", doc: "", snippet: "(\"${1}\", ${2})" },
        { en: "exists", bn: "আছে", roman: ["ache"], sig: "exists(path: &str): bool", doc: "", snippet: "(\"${1}\")" },
        { en: "remove", bn: "ফাইলমুছুন", roman: ["filemuchun"], sig: "remove(path: &str): !", doc: "Deletes a file.", snippet: "(\"${1}\")" },
        { en: "listDir", bn: "ফোল্ডারদেখুন", roman: ["folderdekhun"], sig: "listDir(path: &str): List[string]!", doc: "", snippet: "(\"${1}\")" },
        { en: "createDir", bn: "ফোল্ডারতৈরি", roman: ["foldertoiri"], sig: "createDir(path: &str): !", doc: "", snippet: "(\"${1}\")" },
        { en: "createDirAll", bn: "সবফোল্ডারতৈরি", roman: ["sobfoldertoiri"], sig: "createDirAll(path: &str): !", doc: "", snippet: "(\"${1}\")" },
        { en: "rename", bn: "নামবদল", roman: ["nambodol"], sig: "rename(from: &str, to: &str): !", doc: "", snippet: "(\"${1}\", \"${2}\")" },
        { en: "isDir", sig: "isDir(path: &str): bool", doc: "", snippet: "(\"${1}\")" },
        { en: "isFile", sig: "isFile(path: &str): bool", doc: "", snippet: "(\"${1}\")" },
        { en: "fileSize", sig: "fileSize(path: &str): u64!", doc: "The file's size in bytes.", snippet: "(\"${1}\")" },
        { en: "removeDir", sig: "removeDir(path: &str): !", doc: "Deletes an empty folder.", snippet: "(\"${1}\")" },
    ],
    io: [
        { en: "readLine", bn: "লাইনপড়ুন", roman: ["lineporun"], sig: "readLine(): string?", doc: "A line typed by the user (null at the end).", snippet: "()" },
        { en: "readAll", sig: "readAll(): string", doc: "All the rest of the input.", snippet: "()" },
        { en: "ask", sig: "ask(question: &str): string", doc: "Prints the question, then reads the answer (a line).", snippet: "(\"${1}\")" },
    ],
    time: [
        { en: "now", bn: "এখন", roman: ["ekhon"], sig: "now(): Instant", doc: "For measuring time.", snippet: "()" },
        { en: "sleep", bn: "ঘুম", roman: ["ghum"], sig: "sleep(millis: u64)", doc: "Waits this many milliseconds.", snippet: "(${1:1000})" },
        { en: "localNow", bn: "স্থানীয়_সময়", roman: ["sthaniyo_somoy"], sig: "localNow(): ZonedTime", doc: "The date and time here.", snippet: "()" },
        { en: "utcNow", sig: "utcNow(): DateTime", doc: "", snippet: "()" },
        { en: "unixSeconds", sig: "unixSeconds(): i64", doc: "The seconds since 1970-01-01 00:00 UTC.", snippet: "()" },
        { en: "unixMillis", sig: "unixMillis(): i64", doc: "The milliseconds since 1970-01-01 00:00 UTC.", snippet: "()" },
    ],
    process: [
        { en: "args", bn: "তথ্যসমূহ", roman: ["tothyoshomuho"], sig: "args(): List[&str]", doc: "The program's command-line arguments.", snippet: "()" },
        { en: "run", bn: "চালান", roman: ["chalan"], sig: "run(program: &str, args: &[]&str): Output!", doc: "Runs a program and waits.", snippet: "(\"${1}\", &[${2}])" },
        { en: "call", sig: "call(program: &str, args: &[]&str): i32!", doc: "Runs a program on this console and waits; gives its exit code.", snippet: "(\"${1}\", &[${2}])" },
        { en: "temporaryFile", sig: "temporaryFile(kind: &str): string", doc: "A path for a temporary file of this program.", snippet: "(\"${1}\")" },
        { en: "exit", bn: "প্রস্থান", roman: ["prosthan"], sig: "exit(code: i32): never", doc: "Ends the program.", snippet: "(${1:0})" },
    ],
    task: [
        { en: "block", sig: "block(future: Future[T]): T", doc: "Runs async code from `main`.", snippet: "(${1})" },
        { en: "spawn", sig: "spawn(future: Future[()]): Task", doc: "Runs a future alongside others; `await t.wait()`.", snippet: "(${1})" },
        { en: "sleep", sig: "async sleep(d: Duration)", doc: "Waits without blocking other tasks.", snippet: "(${1})" },
        { en: "blocking", sig: "async blocking(work: function(): R + Send): R", doc: "Runs slow work on another thread.", snippet: "(${1})" },
        { en: "yieldNow", sig: "async yieldNow()", doc: "Lets other tasks run.", snippet: "()" },
        { en: "all", sig: "async all(futures: List[Future[T]]): List[T]", doc: "", snippet: "(${1})" },
        { en: "timeout", sig: "async timeout(limit: Duration, future: Future[T]): T?", doc: "", snippet: "(${1}, ${2})" },
    ],
    signal: [
        { en: "stopRequested", bn: "থামার_অনুরোধ", roman: ["thamar_onurodh"], sig: "stopRequested(): bool", doc: "True once Ctrl+C or a stop request came.", snippet: "()" },
        { en: "waitForStop", bn: "থামার_অপেক্ষা", roman: ["thamar_opekkha"], sig: "waitForStop()", doc: "Waits until Ctrl+C or a stop request comes.", snippet: "()" },
    ],
};

// Modules for `import ...`.
export const IMPORT_PATHS = [
    "alloc.list", "alloc.map", "alloc.shared", "core.text", "core.json", "core.regex", "core.compress", "core.math", "core.bytes",
    "core.future", "std.fs", "std.io", "std.time", "std.process", "std.env", "std.path", "std.thread",
    "std.task", "std.net", "std.http", "std.tls", "std.url", "std.command", "std.term", "std.zip", "std.random", "std.dns", "std.test", "std.args",
    "std.signal", "std.sync", "std.serial", "core.io", "core.hash", "core.encoding",
];
