import { Alert } from 'react-native';
export default function calcular(number1, number2, number3) {
    
    let media = (parseFloat(number1) + parseFloat(number2) + parseFloat(number3)) / 3
    alert(`A nota do alune é ${media}.`);
    
    if (media < 6) {
        alert('Aluno reprovado.');
    } else {
        alert('Aluno aprovado.');
    }
}