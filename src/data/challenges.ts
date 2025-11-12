export type Challenge = {
  id: number;
  title: string;
  description: string;
  initialCode: string;
  solution: (code: string) => boolean;
  level: string;
};

export const challenges = [
  // --- DÉBUTANT ---
  {
    id: 1,
    title: "Addition simple",
    description: "Écris une fonction qui additionne deux nombres.",
    initialCode: `function add(a, b) {\n  // ton code ici\n}`,
    solution: (code: string) => {
      try {
        eval(code + "; if(add(2,3)!==5||add(0,0)!==0)throw Error();");
        return true;
      } catch {
        return false;
      }
    },
    level: "Débutant",
  },
  {
    id: 2,
    title: "Retourne la longueur d'une chaîne",
    description: "Écris une fonction qui retourne la longueur de la chaîne passée en argument.",
    initialCode: `function getLength(str) {\n  // ton code ici\n}`,
    solution: (code: string) => {
      try {
        eval(code + "; if(getLength('salut')!==5||getLength('')!==0)throw Error();");
        return true;
      } catch {
        return false;
      }
    },
    level: "Débutant",
  },
  {
    id: 3,
    title: "Première lettre d'une chaîne",
    description: "Écris une fonction qui retourne la première lettre d'une chaîne.",
    initialCode: `function firstChar(str) {\n  // ton code ici\n}`,
    solution: (code: string) => {
      try {
        eval(code + "; if(firstChar('bonjour')!=='b'||firstChar('abc')!=='a')throw Error();");
        return true;
      } catch {
        return false;
      }
    },
    level: "Débutant",
  },
  {
    id: 4,
    title: "Carré d'un nombre",
    description: "Écris une fonction qui retourne le carré du nombre passé en argument.",
    initialCode: `function square(n) {\n  // ton code ici\n}`,
    solution: (code: string) => {
      try {
        eval(code + "; if(square(4)!==16||square(-3)!==9)throw Error();");
        return true;
      } catch {
        return false;
      }
    },
    level: "Débutant",
  },
  {
    id: 5,
    title: "Retourne 'Bonjour !'",
    description: "Écris une fonction qui retourne exactement la chaîne 'Bonjour !'.",
    initialCode: `function hello() {\n  // ton code ici\n}`,
    solution: (code: string) => {
      try {
        eval(code + "; if(hello()!=='Bonjour !')throw Error();");
        return true;
      } catch {
        return false;
      }
    },
    level: "Débutant",
  },

  // --- INTERMÉDIAIRE ---
  {
    id: 6,
    title: "Trouver le max dans un tableau",
    description: "Écris une fonction qui retourne le plus grand nombre d'un tableau.",
    initialCode: `function findMax(arr) {\n  // ton code ici\n}`,
    solution: (code: string) => {
      try {
        eval(code + "; if(findMax([1,2,3])!==3||findMax([-7,-2,-9])!==-2)throw Error();");
        return true;
      } catch {
        return false;
      }
    },
    level: "Intermédiaire",
  },
  {
    id: 7,
    title: "Filtrer les nombres pairs",
    description: "Écris une fonction qui retourne uniquement les nombres pairs d'un tableau.",
    initialCode: `function filterEven(arr) {\n  // ton code ici\n}`,
    solution: (code: string) => {
      try {
        eval(
          code +
            "; \
          var r1=filterEven([1,2,3,4]); \
          var r2=filterEven([9,13,21]); \
          if(JSON.stringify(r1)!='[2,4]'||JSON.stringify(r2)!='[]')throw Error();"
        );
        return true;
      } catch {
        return false;
      }
    },
    level: "Intermédiaire",
  },
  {
    id: 8,
    title: "Compter les mots d'une phrase",
    description: "Écris une fonction qui retourne le nombre de mots dans une phrase.",
    initialCode: `function countWords(phrase) {\n  // ton code ici\n}`,
    solution: (code: string) => {
      try {
        eval(
          code + "; if(countWords('salut toi')!==2||countWords('un deux trois')!==3)throw Error();"
        );
        return true;
      } catch {
        return false;
      }
    },
    level: "Intermédiaire",
  },
  {
    id: 9,
    title: "Inverser un tableau",
    description: "Écris une fonction qui prend un tableau et le retourne inversé.",
    initialCode: `function reverseArray(arr) {\n  // ton code ici\n}`,
    solution: (code: string) => {
      try {
        eval(
          code + "; var r=reverseArray([1,2,3]); if(JSON.stringify(r)!=='[3,2,1]')throw Error();"
        );
        return true;
      } catch {
        return false;
      }
    },
    level: "Intermédiaire",
  },
  {
    id: 10,
    title: "Somme d'un tableau",
    description: "Écris une fonction qui retourne la somme de tous les éléments du tableau.",
    initialCode: `function sumArray(arr) {\n  // ton code ici\n}`,
    solution: (code: string) => {
      try {
        eval(code + "; if(sumArray([1,2,3,4])!==10||sumArray([0,-2,7])!==5)throw Error();");
        return true;
      } catch {
        return false;
      }
    },
    level: "Intermédiaire",
  },

  // --- DIFFICILE ---
  {
    id: 11,
    title: "Palindrome strict",
    description:
      "Écris une fonction qui teste si une chaîne est un palindrome (sans espace, sans majuscule).",
    initialCode: `function isPalindrome(str) {\n  // ton code ici\n}`,
    solution: (code: string) => {
      try {
        eval(code + "; if(!isPalindrome('Kayak')||isPalindrome('bonjour'))throw Error();");
        return true;
      } catch {
        return false;
      }
    },
    level: "Difficile",
  },
  {
    id: 12,
    title: "Somme des nombres impairs",
    description:
      "Écris une fonction qui calcule la somme de tous les nombres impairs dans un tableau.",
    initialCode: `function sumOdd(arr) {\n  // ton code ici\n}`,
    solution: (code: string) => {
      try {
        eval(code + "; if(sumOdd([1,3,4,8])!==4||sumOdd([9,2,3,7])!==19)throw Error();");
        return true;
      } catch {
        return false;
      }
    },
    level: "Difficile",
  },
  {
    id: 13,
    title: "Trouver l'index d'un élément",
    description:
      "Écris une fonction qui retourne l'index d'un élément dans un tableau ou -1 s'il n'y est pas.",
    initialCode: `function findIndex(arr, val) {\n  // ton code ici\n}`,
    solution: (code: string) => {
      try {
        eval(code + "; if(findIndex([1,2,3],2)!==1||findIndex([5,6,7],4)!==-1)throw Error();");
        return true;
      } catch {
        return false;
      }
    },
    level: "Difficile",
  },
  {
    id: 14,
    title: "Remplacer toutes les voyelles",
    description: "Écris une fonction qui remplace toutes les voyelles d'une chaîne par '*'.",
    initialCode: `function replaceVowels(str) {\n  // ton code ici\n}`,
    solution: (code: string) => {
      try {
        eval(
          code +
            "; if(replaceVowels('salut')!=='s*l*t'||replaceVowels('aeiou')!=='*****')throw Error();"
        );
        return true;
      } catch {
        return false;
      }
    },
    level: "Difficile",
  },
  {
    id: 15,
    title: "Produit des éléments d'un tableau",
    description: "Écris une fonction qui retourne le produit de tous les nombres d'un tableau.",
    initialCode: `function productArray(arr) {\n  // ton code ici\n}`,
    solution: (code: string) => {
      try {
        eval(code + "; if(productArray([1,2,3])!==6||productArray([2,3,4])!==24)throw Error();");
        return true;
      } catch {
        return false;
      }
    },
    level: "Difficile",
  },
];
