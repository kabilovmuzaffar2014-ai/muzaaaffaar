const userName = prompt('ismingiz kiriting')

const nameElement = document.createElement('div')

nameElement.textContent  = 'ism:'  +'   '+  userName;

nameElement.style.fontSize = '50px'
nameElement.style.color = 'yellow'
nameElement.style.textAlign = 'center'
nameElement.style.position = 'absolute'
nameElement.style.top = '50%'
nameElement.style.left = '10%'


document.body.appendChild(nameElement)









const userFamiliya = prompt('familiyangiz kiriting')

const familiyaElement = document.createElement('div')

familiyaElement.textContent = 'Familiya' +    +   userFamiliya ; 

familiyaElement.style.fontSize = '50px'
familiyaElement.style.color = 'yellow'
familiyaElement.style.textAlign = 'center'
familiyaElement.style.position = 'absolute'
familiyaElement.style.top = '50%'
familiyaElement.style.left = '25%'

document.body.appendChild(familiyaElement)








const userAge = prompt('yoshingizni kiriting')

const ageElement = document.createElement('div')

ageElement.textContent = 'Yosh' +    +   userAge ; 

ageElement.style.fontSize = '50px'
ageElement.style.color = 'yellow'
ageElement.style.textAlign = 'center'
ageElement.style.position = 'absolute'
ageElement.style.top = '50%'
ageElement.style.left = '45%'

document.body.appendChild(ageElement)

