import primitives from './primitives.json';
import lightTheme from './theme-light.json';
import darkTheme from './theme-dark.json';

type TokenObject = { [key: string]: any };

/**
 * Recursively parses token files and replaces curly-brace paths 
 * with their actual values from primitives.json
 */
function resolveTokens(themeLayer: TokenObject, primitiveLayer: TokenObject): TokenObject {
  const resolveValue = (val: string): any => {
    // Looks for patterns like {colour.L1 ink} or {text.16px}
    const match = val.match(/^\{([^}]+)\}$/);
    if (!match) return val;

    const path = match[1].split('.');
    return path.reduce((obj, key) => obj?.[key], primitiveLayer)?.$value ?? val;
  };

  const processNode = (node: TokenObject): TokenObject => {
    if (node && typeof node === 'object') {
      if ('$value' in node) {
        return { ...node, $value: resolveValue(node.$value) };
      }
      const result: TokenObject = {};
      for (const key in node) {
        result[key] = processNode(node[key]);
      }
      return result;
    }
    return node;
  };

  return processNode(themeLayer);
}

// Fully resolved, production-ready runtime themes
export const resolvedLightTheme = resolveTokens(lightTheme, primitives);
export const resolvedDarkTheme = resolveTokens(darkTheme, primitives);
