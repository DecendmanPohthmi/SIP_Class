package Day1.Assignment.Leetcode;

/**
 * patter2
 */

import java.util.*;
public class patter2 {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        System.out.print("Enter the number of rows: ");
        int num = scanner.nextInt();
        int ans = 1;
        for(int i = 1; i <= num; i++) {
            for(int j = 1; j <= i; j++) {
                System.out.print(ans++ + " ");
            }
            System.out.println("");
        }
        scanner.close();
    }
}