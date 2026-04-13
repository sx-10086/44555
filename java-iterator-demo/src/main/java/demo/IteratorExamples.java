package demo;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Iterator;
import java.util.List;
import java.util.ListIterator;

/**
 * 演示：Iterator / ListIterator 是什么、能否改集合、和「存不存地址」的直觉问题。
 * <p>
 * 运行方式（在 java-iterator-demo 目录下）：
 * <ul>
 *   <li>双击 {@code run.cmd}（无需 Maven；若 JDK 路径不同请编辑脚本里的 JDK=）</li>
 *   <li>{@code mvn -q compile exec:java}（需配置 JAVA_HOME 指向 JDK，且已安装 Maven）</li>
 *   <li>{@code javac -encoding UTF-8 -d out src/main/java/demo/IteratorExamples.java} 然后 {@code java -cp out demo.IteratorExamples}</li>
 * </ul>
 */
public final class IteratorExamples {

    private IteratorExamples() {}

    public static void main(String[] args) {
        System.out.println("=== 1. Iterator：单向，一般只能安全地 remove，没有 set ===");
        demoPlainIterator();

        System.out.println("\n=== 2. ListIterator：双向，可在光标处 set / add / remove ===");
        demoListIteratorModify();

        System.out.println("\n=== 3. 迭代器「存什么」：不拷贝整份列表数据，而是关联原列表 + 游标 ===");
        demoSameListReference();
    }

    /** 普通 Iterator：next/hasNext；可选 remove（删掉刚 next 出来的那个），没有 set。 */
    private static void demoPlainIterator() {
        List<String> list = new ArrayList<>(Arrays.asList("a", "b", "c"));
        Iterator<String> it = list.iterator();
        while (it.hasNext()) {
            String s = it.next();
            if ("b".equals(s)) {
                it.remove(); // 合法：通过迭代器删除当前元素
            }
        }
        System.out.println("删掉 b 之后: " + list);
    }

    /** ListIterator：set 替换「上一次 next/previous 返回的位置」上的元素。 */
    private static void demoListIteratorModify() {
        List<String> list = new ArrayList<>(Arrays.asList("apple", "banana", "cherry"));
        ListIterator<String> lit = list.listIterator();
        while (lit.hasNext()) {
            String s = lit.next();
            if ("banana".equals(s)) {
                lit.set("BANANA"); // 把当前位置的元素改成新对象
            }
        }
        System.out.println("替换后: " + list);

        // 从尾部往前遍历
        ListIterator<String> back = list.listIterator(list.size());
        System.out.print("从后往前: ");
        while (back.hasPrevious()) {
            System.out.print(back.previous() + " ");
        }
        System.out.println();
    }

    /**
     * 说明：迭代器对象内部通常持有对「同一个 List 实例」的引用，并记录索引/节点位置。
     * 所以通过 set/remove 改的是原集合里的槽位，不是「迭代器里存了一份副本」。
     */
    private static void demoSameListReference() {
        List<String> list = new ArrayList<>(Arrays.asList("x", "y"));
        ListIterator<String> lit = list.listIterator();
        lit.next();
        lit.set("X"); // 改的是 list 里下标 0 的位置

        System.out.println("list 本身: " + list);
        System.out.println("说明：修改发生在 list 上；ListIterator 通过引用和游标操作原列表。");
    }
}
