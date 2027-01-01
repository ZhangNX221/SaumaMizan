const jar = new Map();
const optionsByName = new Map();

export async function cookies() {
  return {
    get(name) {
      if (!jar.has(name)) return undefined;
      return { name, value: jar.get(name) };
    },
    set(name, value, options) {
      jar.set(name, value);
      if (options) optionsByName.set(name, options);
    },
    delete(name) {
      jar.delete(name);
      optionsByName.delete(name);
    },
  };
}

export const __testCookies = {
  clear() {
    jar.clear();
    optionsByName.clear();
  },
  set(name, value) {
    jar.set(name, value);
  },
  get(name) {
    return jar.get(name);
  },
  getOptions(name) {
    return optionsByName.get(name);
  },
};
