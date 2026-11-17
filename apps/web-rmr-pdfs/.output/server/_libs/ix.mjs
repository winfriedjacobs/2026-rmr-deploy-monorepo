import { __asyncGenerator, __asyncValues, __await, __awaiter } from "tslib";
//#region ../../node_modules/ix/util/bindcallback.mjs
/**
* @ignore
*/
function bindCallback(func, thisArg, argCount) {
	if (typeof thisArg === "undefined") return func;
	switch (argCount) {
		case 0: return function() {
			return func.call(thisArg);
		};
		case 1: return function(arg) {
			return func.call(thisArg, arg);
		};
		case 2: return function(value, index) {
			return func.call(thisArg, value, index);
		};
		case 3: return function(value, index, collection) {
			return func.call(thisArg, value, index, collection);
		};
		default: return function() {
			return func.apply(thisArg, arguments);
		};
	}
}
//#endregion
//#region ../../node_modules/ix/util/identity.mjs
/**
* @ignore
*/
function identityAsync(x) {
	return __awaiter(this, void 0, void 0, function* () {
		return x;
	});
}
//#endregion
//#region ../../node_modules/ix/util/isiterable.mjs
/** @ignore */
var isNumber = (x) => typeof x === "number";
/** @ignore */
var isBoolean = (x) => typeof x === "boolean";
/** @ignore */
var isFunction = (x) => typeof x === "function";
/** @ignore */
var isObject = (x) => x != null && Object(x) === x;
/** @ignore */
var isPromise = (x) => {
	return isObject(x) && isFunction(x.then);
};
/** @ignore */
function isArrayLike(x) {
	return isObject(x) && isNumber(x["length"]);
}
/** @ignore */
function isIterable(x) {
	return x != null && isFunction(x[Symbol.iterator]);
}
/** @ignore */
function isIterator(x) {
	return isObject(x) && !isFunction(x[Symbol.iterator]) && isFunction(x["next"]);
}
/** @ignore */
function isAsyncIterable(x) {
	return isObject(x) && isFunction(x[Symbol.asyncIterator]);
}
/** @ignore */
function isObservable(x) {
	return x != null && Object(x) === x && typeof x["subscribe"] === "function";
}
/** @ignore */
var isReadableNodeStream = (x) => {
	return isObject(x) && isFunction(x["pipe"]) && isFunction(x["_read"]) && isBoolean(x["readable"]) && isObject(x["_readableState"]);
};
/** @ignore */
var isWritableNodeStream = (x) => {
	return isObject(x) && isFunction(x["end"]) && isFunction(x["_write"]) && isBoolean(x["writable"]) && isObject(x["_writableState"]);
};
//#endregion
//#region ../../node_modules/ix/util/tointeger.mjs
/**
* @ignore
*/
function toInteger(value) {
	const number = Number(value);
	if (isNaN(number)) return 0;
	if (number === 0 || !isFinite(number)) return number;
	return (number > 0 ? 1 : -1) * Math.floor(Math.abs(number));
}
//#endregion
//#region ../../node_modules/ix/util/tolength.mjs
var maxSafeInteger = Math.pow(2, 53) - 1;
/**
* @ignore
*/
function toLength(value) {
	const len = toInteger(value);
	return Math.min(Math.max(len, 0), maxSafeInteger);
}
//#endregion
//#region ../../node_modules/ix/aborterror.mjs
/** @ignore */
var AbortError = class AbortError extends Error {
	constructor(message = "The operation has been aborted") {
		super(message);
		Object.setPrototypeOf(this, AbortError.prototype);
		Error.captureStackTrace(this, this.constructor);
		this.name = "AbortError";
	}
	get [Symbol.toStringTag]() {
		return "AbortError";
	}
};
function throwIfAborted(signal) {
	if (signal && signal.aborted) throw new AbortError();
}
Object.defineProperty(AbortError, Symbol.hasInstance, {
	writable: true,
	configurable: true,
	value(x) {
		return isObject(x) && (x.constructor.name === "AbortError" || x[Symbol.toStringTag] === "AbortError");
	}
});
//#endregion
//#region ../../node_modules/ix/asynciterable/asynciterablex.mjs
/**
* This class serves as the base for all operations which support [Symbol.asyncIterator].
*/
var AsyncIterableX = class AsyncIterableX {
	/** @nocollapse */
	forEach(projection, thisArg, signal) {
		var _a, e_1, _b, _c;
		return __awaiter(this, void 0, void 0, function* () {
			const source = signal ? new WithAbortAsyncIterable$1(this, signal) : this;
			let i = 0;
			try {
				for (var _d = true, source_1 = __asyncValues(source), source_1_1; source_1_1 = yield source_1.next(), _a = source_1_1.done, !_a; _d = true) {
					_c = source_1_1.value;
					_d = false;
					const item = _c;
					yield projection.call(thisArg, item, i++, signal);
				}
			} catch (e_1_1) {
				e_1 = { error: e_1_1 };
			} finally {
				try {
					if (!_d && !_a && (_b = source_1.return)) yield _b.call(source_1);
				} finally {
					if (e_1) throw e_1.error;
				}
			}
		});
	}
	pipe(...args) {
		let i = -1;
		const n = args.length;
		let acc = this;
		while (++i < n) acc = args[i](AsyncIterableX.as(acc));
		return acc;
	}
	/** @nocollapse */
	static from(source, selector = identityAsync, thisArg) {
		const fn = bindCallback(selector, thisArg, 2);
		if (isIterable(source) || isAsyncIterable(source)) return new FromAsyncIterable(source, fn);
		if (isPromise(source)) return new FromPromiseIterable(source, fn);
		if (isObservable(source)) return new FromObservableAsyncIterable(source, fn);
		if (isArrayLike(source)) return new FromArrayIterable(source, fn);
		if (isIterator(source)) return new FromAsyncIterable({ [Symbol.asyncIterator]: () => source }, fn);
		throw new TypeError("Input type not supported");
	}
	/**
	* Converts the input into an async-iterable sequence.
	*
	* @param {*} source The source to convert to an async-iterable sequence.
	* @returns {AsyncIterableX<*>} An async-iterable containing the input.
	*/
	/** @nocollapse */
	static as(source) {
		if (source instanceof AsyncIterableX) return source;
		if (typeof source === "string") return new FromArrayIterable([source], identityAsync);
		if (isIterable(source) || isAsyncIterable(source)) return new FromAsyncIterable(source, identityAsync);
		if (isPromise(source)) return new FromPromiseIterable(source, identityAsync);
		if (isObservable(source)) return new FromObservableAsyncIterable(source, identityAsync);
		if (isArrayLike(source)) return new FromArrayIterable(source, identityAsync);
		return new FromArrayIterable([source], identityAsync);
	}
};
AsyncIterableX.prototype[Symbol.toStringTag] = "AsyncIterableX";
Object.defineProperty(AsyncIterableX, Symbol.hasInstance, {
	writable: true,
	configurable: true,
	value(inst) {
		return !!(inst && inst[Symbol.toStringTag] === "AsyncIterableX");
	}
});
var ARRAY_VALUE = "value";
var ARRAY_ERROR = "error";
/** @ignore */
/** @ignore */
var AsyncSink = class {
	constructor() {
		this._ended = false;
		this._values = [];
		this._resolvers = [];
	}
	[Symbol.asyncIterator]() {
		return this;
	}
	write(value) {
		this._push({
			type: ARRAY_VALUE,
			value
		});
	}
	error(error) {
		this._push({
			type: ARRAY_ERROR,
			error
		});
	}
	_push(item) {
		if (this._ended) throw new Error("AsyncSink already ended");
		if (this._resolvers.length > 0) {
			const { resolve, reject } = this._resolvers.shift();
			if (item.type === ARRAY_ERROR) reject(item.error);
			else resolve({
				done: false,
				value: item.value
			});
		} else this._values.push(item);
	}
	next() {
		if (this._values.length > 0) {
			const { type, value, error } = this._values.shift();
			if (type === ARRAY_ERROR) return Promise.reject(error);
			else return Promise.resolve({
				done: false,
				value
			});
		}
		if (this._ended) return Promise.resolve({ done: true });
		return new Promise((resolve, reject) => {
			this._resolvers.push({
				resolve,
				reject
			});
		});
	}
	end() {
		while (this._resolvers.length > 0) this._resolvers.shift().resolve({ done: true });
		this._ended = true;
	}
};
/** @ignore */
var FromArrayIterable = class extends AsyncIterableX {
	constructor(source, selector) {
		super();
		this._source = source;
		this._selector = selector;
	}
	[Symbol.asyncIterator]() {
		return __asyncGenerator(this, arguments, function* _a() {
			let i = 0;
			const length = toLength(this._source.length);
			while (i < length) yield yield __await(yield __await(this._selector(this._source[i], i++)));
		});
	}
};
/** @ignore */
var FromAsyncIterable = class extends AsyncIterableX {
	constructor(source, selector) {
		super();
		this._source = source;
		this._selector = selector;
	}
	[Symbol.asyncIterator](signal) {
		return __asyncGenerator(this, arguments, function* _a() {
			var _b, e_2, _c, _d, _e, e_3, _f, _g;
			let i = 0;
			if (signal && this._source instanceof AsyncIterableX) try {
				for (var _h = true, _j = __asyncValues(new WithAbortAsyncIterable$1(this._source, signal)), _k; _k = yield __await(_j.next()), _b = _k.done, !_b; _h = true) {
					_d = _k.value;
					_h = false;
					const item = _d;
					yield yield __await(yield __await(this._selector(item, i++)));
				}
			} catch (e_2_1) {
				e_2 = { error: e_2_1 };
			} finally {
				try {
					if (!_h && !_b && (_c = _j.return)) yield __await(_c.call(_j));
				} finally {
					if (e_2) throw e_2.error;
				}
			}
			else {
				throwIfAborted(signal);
				try {
					for (var _l = true, _m = __asyncValues(this._source), _o; _o = yield __await(_m.next()), _e = _o.done, !_e; _l = true) {
						_g = _o.value;
						_l = false;
						const item = _g;
						throwIfAborted(signal);
						const value = yield __await(this._selector(item, i++));
						throwIfAborted(signal);
						yield yield __await(value);
					}
				} catch (e_3_1) {
					e_3 = { error: e_3_1 };
				} finally {
					try {
						if (!_l && !_e && (_f = _m.return)) yield __await(_f.call(_m));
					} finally {
						if (e_3) throw e_3.error;
					}
				}
			}
		});
	}
};
/** @ignore */
var FromPromiseIterable = class extends AsyncIterableX {
	constructor(source, selector) {
		super();
		this._source = source;
		this._selector = selector;
	}
	[Symbol.asyncIterator]() {
		return __asyncGenerator(this, arguments, function* _a() {
			const item = yield __await(this._source);
			yield yield __await(yield __await(this._selector(item, 0)));
		});
	}
};
/** @ignore */
var FromObservableAsyncIterable = class extends AsyncIterableX {
	constructor(observable, selector) {
		super();
		this._observable = observable;
		this._selector = selector;
	}
	[Symbol.asyncIterator](signal) {
		return __asyncGenerator(this, arguments, function* _a() {
			throwIfAborted(signal);
			const sink = new AsyncSink();
			const subscription = this._observable.subscribe({
				next(value) {
					sink.write(value);
				},
				error(err) {
					sink.error(err);
				},
				complete() {
					sink.end();
				}
			});
			function onAbort() {
				sink.error(new AbortError());
			}
			if (signal) signal.addEventListener("abort", onAbort);
			let i = 0;
			try {
				for (let next; !(next = yield __await(sink.next())).done;) {
					throwIfAborted(signal);
					yield yield __await(yield __await(this._selector(next.value, i++)));
				}
			} finally {
				if (signal) signal.removeEventListener("abort", onAbort);
				subscription.unsubscribe();
			}
		});
	}
};
var WithAbortAsyncIterable$1 = class {
	constructor(source, signal) {
		this._source = source;
		this._signal = signal;
	}
	[Symbol.asyncIterator]() {
		return this._source[Symbol.asyncIterator](this._signal);
	}
};
try {
	((isBrowser) => {
		if (isBrowser) return;
		AsyncIterableX.prototype["pipe"] = nodePipe;
		const readableOpts = (x, opts = x._writableState || { objectMode: true }) => opts;
		function nodePipe(...args) {
			let i = -1;
			let end;
			const n = args.length;
			let prev = this;
			let next;
			while (++i < n) {
				next = args[i];
				if (typeof next === "function") prev = next(AsyncIterableX.as(prev));
				else if (isWritableNodeStream(next)) {
					({end = true} = args[i + 1] || {});
					return isReadableNodeStream(prev) ? prev.pipe(next, { end }) : AsyncIterableX.as(prev).toNodeStream(readableOpts(next)).pipe(next, { end });
				}
			}
			return prev;
		}
	})(typeof window === "object" && typeof document === "object" && document.nodeType === 9);
} catch (e) {}
AsyncIterableX.as;
var from = AsyncIterableX.from;
//#endregion
//#region ../../node_modules/ix/asynciterable/operators/withabort.mjs
/** @ignore */
var WithAbortAsyncIterable = class WithAbortAsyncIterable extends AsyncIterableX {
	constructor(source, signal) {
		super();
		this._source = source;
		this._signal = signal;
	}
	withAbort(signal) {
		return new WithAbortAsyncIterable(this._source, signal);
	}
	[Symbol.asyncIterator]() {
		return this._source[Symbol.asyncIterator](this._signal);
	}
};
/**
* Wraps an existing async-iterable with a new async-iterable which support cancellation.
*
* @template TSource The type of the elements in the source sequence.
* @param {AsyncIterable<TSource>} source The source sequence to wrap with the abort signal.
* @param {AbortSignal} [signal] The abort signal used for cancellation.
* @returns {AsyncIterable<TSource>} The source sequence wrapped with an abort signal for cancellation.
*/
function wrapWithAbort(source, signal) {
	return signal ? new WithAbortAsyncIterable(source, signal) : source;
}
//#endregion
//#region ../../node_modules/ix/asynciterable/first.mjs
/**
* Returns the first element of an async-iterable sequence that matches the predicate if provided, or undefined if no such element exists.
*
* @template T The type of the elements in the source sequence.
* @param {AsyncIterable<T>} source Source async-enumerable sequence.
* @returns {(Promise<S | undefined>)} A Promise containing the first element in the async-iterable sequence,
* or a default value if no such element exists.
*/
function first(source, options) {
	var _a, e_1, _b, _c;
	return __awaiter(this, void 0, void 0, function* () {
		const { ["signal"]: signal, ["thisArg"]: thisArg, ["predicate"]: predicate = () => __awaiter(this, void 0, void 0, function* () {
			return true;
		}) } = options || {};
		throwIfAborted(signal);
		let i = 0;
		try {
			for (var _d = true, _e = __asyncValues(wrapWithAbort(source, signal)), _f; _f = yield _e.next(), _a = _f.done, !_a; _d = true) {
				_c = _f.value;
				_d = false;
				const item = _c;
				if (yield predicate.call(thisArg, item, i++, signal)) return item;
			}
		} catch (e_1_1) {
			e_1 = { error: e_1_1 };
		} finally {
			try {
				if (!_d && !_a && (_b = _e.return)) yield _b.call(_e);
			} finally {
				if (e_1) throw e_1.error;
			}
		}
	});
}
//#endregion
//#region ../../node_modules/ix/asynciterable/toarray.mjs
/**
* Converts an existing async-iterable to a promise containing the array of values.
*
* @template TSource The type of elements in the source sequence.
* @param {AsyncIterable<TSource>} source The source sequence to convert to an array.
* @param {AbortSignal} [signal] An optional abort signal to cancel the operation at any time.
* @returns {Promise<TSource[]>} A promise containing all the items from the source sequence as an array.
*/
function toArray(source, signal) {
	var _a, e_1, _b, _c;
	return __awaiter(this, void 0, void 0, function* () {
		throwIfAborted(signal);
		const results = [];
		try {
			for (var _d = true, _e = __asyncValues(wrapWithAbort(source, signal)), _f; _f = yield _e.next(), _a = _f.done, !_a; _d = true) {
				_c = _f.value;
				_d = false;
				const item = _c;
				results.push(item);
			}
		} catch (e_1_1) {
			e_1 = { error: e_1_1 };
		} finally {
			try {
				if (!_d && !_a && (_b = _e.return)) yield _b.call(_e);
			} finally {
				if (e_1) throw e_1.error;
			}
		}
		return results;
	});
}
//#endregion
//#region ../../node_modules/ix/asynciterable/operators/map.mjs
/** @ignore */
var MapAsyncIterable = class extends AsyncIterableX {
	constructor(source, selector, thisArg) {
		super();
		this._source = source;
		this._selector = selector;
		this._thisArg = thisArg;
	}
	[Symbol.asyncIterator](signal) {
		return __asyncGenerator(this, arguments, function* _a() {
			var _b, e_1, _c, _d;
			throwIfAborted(signal);
			let i = 0;
			try {
				for (var _e = true, _f = __asyncValues(wrapWithAbort(this._source, signal)), _g; _g = yield __await(_f.next()), _b = _g.done, !_b; _e = true) {
					_d = _g.value;
					_e = false;
					const item = _d;
					const result = yield __await(this._selector.call(this._thisArg, item, i++, signal));
					yield yield __await(result);
				}
			} catch (e_1_1) {
				e_1 = { error: e_1_1 };
			} finally {
				try {
					if (!_e && !_b && (_c = _f.return)) yield __await(_c.call(_f));
				} finally {
					if (e_1) throw e_1.error;
				}
			}
		});
	}
};
/**
* Projects each element of an async-enumerable sequence into a new form.
*
* @template TSource The type of the elements in the source sequence.
* @template TResult The type of the elements in the result sequence, obtained by running the selector
* function for each element in the source sequence.
* @param {((value: TSource, index: number, signal?: AbortSignal) => Promise<TResult> | TResult)} selector A transform function
* to apply to each source element.
* @param {*} [thisArg] Optional this for binding to the selector.
* @returns {OperatorAsyncFunction<TSource, TResult>} An async-iterable sequence whose elements are the result of invoking the transform
* function on each element of source.
*/
function map(selector, thisArg) {
	return function mapOperatorFunction(source) {
		return new MapAsyncIterable(source, selector, thisArg);
	};
}
//#endregion
//#region ../../node_modules/ix/asynciterable/operators/endwith.mjs
/** @ignore */
var EndWithAsyncIterable = class extends AsyncIterableX {
	constructor(source, args) {
		super();
		this._source = source;
		this._args = args;
	}
	[Symbol.asyncIterator](signal) {
		return __asyncGenerator(this, arguments, function* _a() {
			var _b, e_1, _c, _d;
			throwIfAborted(signal);
			try {
				for (var _e = true, _f = __asyncValues(wrapWithAbort(this._source, signal)), _g; _g = yield __await(_f.next()), _b = _g.done, !_b; _e = true) {
					_d = _g.value;
					_e = false;
					yield yield __await(_d);
				}
			} catch (e_1_1) {
				e_1 = { error: e_1_1 };
			} finally {
				try {
					if (!_e && !_b && (_c = _f.return)) yield __await(_c.call(_f));
				} finally {
					if (e_1) throw e_1.error;
				}
			}
			for (const x of this._args) yield yield __await(x);
		});
	}
};
/**
* Append values to an async-iterable sequence.
*
* @template TSource The type of the elements in the source sequence.
* @param {...TSource[]} args The values to append to the end of the async-iterable sequence.
* @returns {MonoTypeOperatorAsyncFunction<TSource>} An operator which appends values to the end of the sequence.
*/
function endWith(...args) {
	return function endsWithOperatorFunction(source) {
		return new EndWithAsyncIterable(source, args);
	};
}
//#endregion
//#region ../../node_modules/ix/asynciterable/operators/pairwise.mjs
/** @ignore */
var PairwiseAsyncIterable = class extends AsyncIterableX {
	constructor(source) {
		super();
		this._source = source;
	}
	[Symbol.asyncIterator](signal) {
		return __asyncGenerator(this, arguments, function* _a() {
			var _b, e_1, _c, _d;
			throwIfAborted(signal);
			let value;
			let hasValue = false;
			try {
				for (var _e = true, _f = __asyncValues(wrapWithAbort(this._source, signal)), _g; _g = yield __await(_f.next()), _b = _g.done, !_b; _e = true) {
					_d = _g.value;
					_e = false;
					const item = _d;
					if (!hasValue) hasValue = true;
					else yield yield __await([value, item]);
					value = item;
				}
			} catch (e_1_1) {
				e_1 = { error: e_1_1 };
			} finally {
				try {
					if (!_e && !_b && (_c = _f.return)) yield __await(_c.call(_f));
				} finally {
					if (e_1) throw e_1.error;
				}
			}
		});
	}
};
/**
* Returns a sequence of each element in the input sequence and its predecessor, with the exception of the
* first element which is only returned as the predecessor of the second element.
*
* @template TSource The type of the elements in the source sequence.
* @returns {OperatorAsyncFunction<TSource, TSource[]>} The result sequence.
*/
function pairwise() {
	return function pairwiseOperatorFunction(source) {
		return new PairwiseAsyncIterable(source);
	};
}
//#endregion
//#region ../../node_modules/ix/asynciterable/operators/startwith.mjs
/** @ignore */
var StartWithAsyncIterable = class extends AsyncIterableX {
	constructor(source, args) {
		super();
		this._source = source;
		this._args = args;
	}
	[Symbol.asyncIterator](signal) {
		return __asyncGenerator(this, arguments, function* _a() {
			var _b, e_1, _c, _d;
			throwIfAborted(signal);
			for (const x of this._args) yield yield __await(x);
			try {
				for (var _e = true, _f = __asyncValues(wrapWithAbort(this._source, signal)), _g; _g = yield __await(_f.next()), _b = _g.done, !_b; _e = true) {
					_d = _g.value;
					_e = false;
					yield yield __await(_d);
				}
			} catch (e_1_1) {
				e_1 = { error: e_1_1 };
			} finally {
				try {
					if (!_e && !_b && (_c = _f.return)) yield __await(_c.call(_f));
				} finally {
					if (e_1) throw e_1.error;
				}
			}
		});
	}
};
/**
* Prepend a value to an async-iterable sequence.
*
* @template TSource The type of the elements in the source sequence.
* @param {...TSource[]} args Elements to prepend to the specified sequence.
* @returns The source sequence prepended with the specified values.
*/
function startWith(...args) {
	return function startWithOperatorFunction(source) {
		return new StartWithAsyncIterable(source, args);
	};
}
//#endregion
//#region ../../node_modules/ix/asynciterable/operators/takelast.mjs
/** @ignore */
var TakeLastAsyncIterable = class extends AsyncIterableX {
	constructor(source, count) {
		super();
		this._source = source;
		this._count = count;
	}
	[Symbol.asyncIterator](signal) {
		return __asyncGenerator(this, arguments, function* _a() {
			var _b, e_1, _c, _d;
			throwIfAborted(signal);
			if (this._count > 0) {
				const q = [];
				try {
					for (var _e = true, _f = __asyncValues(wrapWithAbort(this._source, signal)), _g; _g = yield __await(_f.next()), _b = _g.done, !_b; _e = true) {
						_d = _g.value;
						_e = false;
						const item = _d;
						if (q.length >= this._count) q.shift();
						q.push(item);
					}
				} catch (e_1_1) {
					e_1 = { error: e_1_1 };
				} finally {
					try {
						if (!_e && !_b && (_c = _f.return)) yield __await(_c.call(_f));
					} finally {
						if (e_1) throw e_1.error;
					}
				}
				while (q.length > 0) yield yield __await(q.shift());
			}
		});
	}
};
/**
* Returns a specified number of contiguous elements from the end of an async-iterable sequence.
*
* @template TSource The type of the elements in the source sequence.
* @param {number} count Number of elements to take from the end of the source sequence.
* @returns {MonoTypeOperatorAsyncFunction<TSource>} An async-iterable sequence containing the specified
* number of elements from the end of the source sequence.
*/
function takeLast(count) {
	return function takeLastOperatorFunction(source) {
		return new TakeLastAsyncIterable(source, count);
	};
}
//#endregion
export { map as a, from as c, endWith as i, startWith as n, toArray as o, pairwise as r, first as s, takeLast as t };
