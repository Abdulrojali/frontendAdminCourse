import validator from 'validator'

 export function sanitizeInput(data) {
               const replaceOnlyText= data.replace(/<[^>]*>/g, ''); 
                const cleanText=validator.whitelist(replaceOnlyText,'a-zA-Z0-9 ')
                return cleanText
            }

    export function validateEmail(data){
      if(validator.isEmail(data)){
        return data.trim()
      }
      else{
        console.log()
      }
    }
