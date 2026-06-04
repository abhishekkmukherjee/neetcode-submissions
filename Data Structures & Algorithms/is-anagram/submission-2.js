class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {

    let firstWord = s.split("").sort().join("");
    let secondWord = t.split("").sort().join("");
    if(firstWord === secondWord){
        return true
    }
    else{
        return false 
    }
    }
}
