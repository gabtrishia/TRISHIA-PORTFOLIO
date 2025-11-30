import java.util.Scanner;

public class calcTrial4 {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        double num1;

        System.out.print("Enter First Number: ");

        if (sc.hasNextDouble()) {
            num1 = sc.nextDouble();
        }else {
            System.out.println("Error! Invalid input for the first number.");
            return;
        }

        String operator;

        System.out.print("Enter an operator: ");
        operator = sc.next().trim();

        char operatorChar = (!operator.isEmpty()) ? operator.charAt(0): '?';

        if (operatorChar != '+' && operatorChar != '-' && operatorChar != '*' && operatorChar != '/' && operatorChar != '%') {
            System.out.println("Error! Invalid operator: " + operator);
            return;
        }

        double num2;
        System.out.print("Enter Second Number: ");

        if (sc.hasNextDouble()){
            num2 = sc.nextDouble();
        } else {
            System.out.print("Error! Invalid input for second number.");
            return;
        }

        double result = 0.0;

        switch (operatorChar) {
            case '+':
                result = num1+num2;
                break;
            case '-':
                result = num1 - num2;
                break;
            case '*':
                result = num1 * num2;
                break;
            case '/':
                if (num2 == 0) {
                    System.out.print("Error! Can't divide by zero.");
                    return;
                }
                result = num1 / num2;
                break;
            case '%':
                result = num1 % num2;
                break;
        }

        System.out.println("Total Result: " + result);

    }
}
