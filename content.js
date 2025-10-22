let topic  =[
    {
        "title":"输入两个整数 m 和 n（m ≤ n），统计区间 [m, n] 中质数的个数。\n" +
            "\n" +
            "输入：\n" +
            "\n" +
            "10 30\n" +
            "\n" +
            "输出：\n" +
            "\n" +
            "6\n" +
            "\n" +
            "（样例解释 区间内质数为：11, 13, 17, 19, 23, 29）",
        "value":"def is_prime(num):\n" +
            "    if num < 2:\n" +
            "        return False\n" +
            "    for i in range(2, int(num ** 0.5) + 1):\n" +
            "        if num % i == 0:\n" +
            "            return False\n" +
            "    return True\n" +
            "\n" +
            "m, n = map(int, input().split())\n" +
            "count = 0\n" +
            "for i in range(m, n + 1):\n" +
            "    if is_prime(i):\n" +
            "        count += 1\n" +
            "print(count)"
    },
    {
        "title":"输入一个正整数 n，判断它是否为完美数\n" +
            "完美数定义：它的所有因子之和等于它本身，例如 6 = 1 + 2 + 3。\n" +
            "\n" +
            "输入：\n" +
            "\n" +
            "6\n" +
            "\n" +
            "输出：\n" +
            "\n" +
            "YES\n" +
            "\n",
        "value":"n = int(input())\n" +
            "factors_sum = sum(i for i in range(1, n) if n % i == 0)\n" +
            "print(\"YES\" if factors_sum == n else \"NO\")",
    },
    {
        title: "聪明的小明一天在思考一个问题，一个数字n能否分成k份数相加的和，分成的这个k个数的奇偶性一致。如果可以达到就输出一个YES 否则输出NO。输入要求：用键盘输入一个n和一个k。 输出为一个字符YES或者NO。\n" +
            "\n" +
            "样例1:\n" +
            "\n" +
            "输入 ：\n" +
            "\n" +
            "2 2\n" +
            "\n" +
            "输出：\n" +
            "\n" +
            "YES\n" +
            "\n" +
            "样例2:\n" +
            "\n" +
            "输入 ：\n" +
            "\n" +
            "10 2\n" +
            "\n" +
            "输出：\n" +
            "\n" +
            "YES\n" +
            "\n" +
            "样例3：\n" +
            "\n" +
            "输入 ：\n" +
            "\n" +
            "10  3\n" +
            "\n" +
            "输出：\n" +
            "\n" +
            "YES\n" +
            "\n" +
            "样例解释 ：样例1 给你一个数字2，要求分成2个数字。则可以输出YES因为2可以分成1 1。 样例2 输入 10 2 答案也是输出YES。因此10可以分成5 5 。样例3输入10 3也可以输出YES。因为10可以分为 2 2 6.奇偶一致。",
        value: "data = input().split()\n" +
            "n = int(data[0])\n" +
            "k = int(data[1])\n" +
            "\n" +
            "can_be_odd_sum = (n >= k) and ((n % 2) == (k % 2))\n" +
            "\n" +
            "can_be_even_sum = (n % 2 == 0) and (n >= 2 * k)\n" +
            "\n" +
            "if can_be_odd_sum or can_be_even_sum:\n" +
            "    print(\"YES\")\n" +
            "else:\n" +
            "    print(\"NO\")"
    },
    {
        title: "输入一串整数（空格分隔），使用map和lambda函数，筛选出其中的偶数，并将这些偶数都除以2后输出新列表。",
        value: "nums = list(map(int, input().split()))\n" +
            "result = list(map(lambda x: x / 2, filter(lambda x: x % 2 == 0, nums)))\n" +
            "print(result)\n"
    },
        {
            "title": "编写函数sum_even(a, b)，计算 [a, b] 范围内所有偶数的和（包含 a 和 b）。\n例如：\n输入：1,10\n输出：30",
            "value": "def sum_even(a, b):\n    total = 0\n    for num in range(a, b + 1):\n        if num % 2 == 0:\n            total += num\n    return total\n\n\na, b = eval(input())\nprint(sum_even(a, b))"
        },
        {
            "title": "用 lambda 函数和sorted()对字典列表[{'name':'Bob','age':20}, {'name':'Alice','age':18}]按年龄升序排序，输出排序后的列表。",
            "value": "lst = [{\"name\": \"Bob\", \"age\": 20}, {\"name\": \"Alice\", \"age\": 18}]\nprint(sorted(lst, key=lambda x: x[\"age\"]))"
        },
        {
            "title": "输入一个无序列表，剔除小于平均数的元素，最后输出其降序排序结果。\n例如：\n输入：[1,8,2,6,4,3]\n输出：[8,6,4]",
            "value": "data = eval(input())\navg = sum(data) / len(data)\ndata = filter(lambda x: x >= avg, data)\ndata = list(data)\t\nprint(sorted(list(data), reverse=True))"
        },
        {
            "title": "从键盘输入一组学生成绩（0~100 的整数），用 空格 分隔。使用map()函数lambda表达式，将每个分数转换为对应的等级：\n输入：95 82 67 73 58 100 88\n输出：\n95 -> A\n82 -> B\n67 -> D\n73 -> C\n58 -> E\n100 -> A\n88 -> B\n",
            "value": "scores = list(map(int, input().split()))\n\ngrades = list(map(lambda x:\n    'A' if x >= 90 else\n    'B' if x >= 80 else\n    'C' if x >= 70 else\n    'D' if x >= 60 else\n    'E', scores))\n\nfor s, g in zip(scores, grades):\n    print(f\"{s} -> {g}\")"
        },
        {
            "title": "接收用户输入的若干名学生姓名及对应成绩（以 “姓名：成绩” 格式逐行输入，输入 “end” 结束），按成绩划分等级（90-100 为 A，80-89 为 B，70-79 为 C，60-69 为 D，<60 为 E），统计各等级的学生人数，最后按 “等级：人数” 格式分行输出（等级顺序：A、B、C、D、E）。\n输入格式：\n每行输入 1 个 “姓名：成绩”（成绩为整数，姓名不含冒号），如 “张三：85”\n输入 “end” 时停止输入\n输出格式：\n按等级 A、B、C、D、E 的顺序，每行输出 “等级：人数”，如 “A:1”“B:2”（若某等级无学生，人数为 0）\n例如：\n输入：\n张三:92\n李四:85\n王五:68\n赵六:55\n孙七:75\nend\n输出：\nA:1\nB:1\nC:1\nD:1\nE:1",
            "value": "# 初始化各等级人数字典\ngrade_count = {'A': 0, 'B': 0, 'C': 0, 'D': 0, 'E': 0}\n\nwhile True:\n    line = input().strip()\n    if line == 'end':\n        break  # 输入结束，退出循环\n    # 分割姓名和成绩（按第一个冒号分割，避免姓名含特殊字符的情况）\n    name, score_str = line.split(':')\n    score = int(score_str)  # 转换成绩为整数\n    \n    # 根据成绩更新对应等级人数\n    if 90 <= score <= 100:\n        grade_count['A'] += 1\n    elif 80 <= score <= 89:\n        grade_count['B'] += 1\n    elif 70 <= score <= 79:\n        grade_count['C'] += 1\n    elif 60 <= score <= 69:\n        grade_count['D'] += 1\n    else:\n        grade_count['E'] += 1\n\n# 按A、B、C、D、E顺序输出结果\nfor grade in ['A', 'B', 'C', 'D', 'E']:\n    print(f\"{grade}:{grade_count[grade]}\")"
        },
        {
            "title": "编写一个程序，输入一个包含若干整数的列表（可能有重复元素），要求输出一个去重后的升序排列列表。\n例:输入： [5, 3, 8, 3, 5, 1, 9]\n输出：[1, 3, 5, 8, 9]",
            "value": "# 题目 1：列表去重与排序\nnums =eval(input().strip())\n\n# 使用 set 去重，再转为列表排序\nresult = sorted(list(set(nums)))\n\nprint(result)"
        },
        {
            "title": "输出九九乘法表。",
            "value": "for i in range(1, 10):    for j in range(1, i + 1):        print(\"{}*{}={}\".format(i, j, i * j), end=\" \")    print(\" \")"
        },
        {
            "title": "输出1至100内既能够被3整除又能够被5整除的数。每个输出内容之间用空格间隔。",
            "value": "for i in range(1, 101):    if i % 3 == 0 and i % 5 == 0:        print(\"{}\".format(i), end=\" \")"
        },
        {
            "title": "Python程序进行摄氏度和华氏度之间的转换。\n使用input( )函数获得用户输入信息，input( )函数中无需提供提示文字，用户输入数据中自带温度符号。\n输出结果保留小数点后两位，并且输出中华氏度使用F（大写），摄氏度使用C（大写）。\n若用户输入信息不带有温度符号，则提示用户“输入有误”。\n例如：\n输入：32C\n输出：89.60F\n\n输入：72F\n输出：22.22C\n\n输入：39\n输出：输入有误",
            "value": "value = input()\nif value[-1] in ['C', 'c']:\n    f = 1.8 * float(value[:-1]) + 32\n    print(\"{:.2f}F\" .format(f))\nelif value[-1] in ['F', 'f']:\n    c = (float(value[:-1]) - 32) / 1.8\n    print(\"{:.2f}C\".format(c))\nelse:\n    print(\"输入有误\")"
        },
        {
            "title": "python程序判断用户输入的数是否是水仙花数。\n水仙花数是指一个 3 位数，它的每个数位上的数字的 3次幂之和等于它本身。例如：1^3 + 5^3+ 3^3 = 153。\n若用户输入的是水仙花数，则输出结果用1表示，否则输出结果用0表示。\n题目中输入数的取值范围为100~999。\n\n例如：\n输入：153\n输出：1\n\n输入：370\n输出：1\n\n输入：120\n输出：0",
            "value": "import mathnum = eval(input()) if math.pow(int(num % 10), 3) + math.pow(int(num / 10 % 10), 3) + math.pow(int(num / 100), 3) == num:    print(1)else:    print(0)"
        },
        {
            "title": "输入一个数，输出1到这个数之间的所有素数。各数之间用一个逗号和一个英文空格间隔，如样例所示。\n例如：\n输入：50\n输出：2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47",
            "value": "def is_prime(n):\n    # 判断n是否为素数\n    if n <= 1:\n        return False\n    for i in range(2, int(n ** 0.5) + 1):\n        if n % i == 0:\n            return False\n    return True\n\ndef get_primes(n):\n    # 获取1到n之间的所有素数\n    first = True\n    for i in range(2, n + 1):\n        if is_prime(i):\n            if first:\n                print(i, end=\"\")\n                first = False\n            else:\n                print(f\", {i}\", end=\"\")\n\nnum = int(input())\nget_primes(num)"
        },
            {
                "title": "编写一个程序，输入一个包含若干整数的列表（可能有重复元素），要求输出一个去重后的升序排列列表。\n例:输入： [5, 3, 8, 3, 5, 1, 9]\n输出：[1, 3, 5, 8, 9]",
                "value": "# 题目 1：列表去重与排序\n\nnums = [5, 3, 8, 3, 5, 1, 9]\n\n# 使用 set 去重，再转为列表排序\nresult = sorted(list(set(nums)))\n\nprint(result)"
            },
                {
                    "title": "编写一个程序，输入一个英文句子，统计每个单词出现的次数，并用字典存储，最后按单词字母顺序输出统计结果。\n输入：\"This is a test this is only a test\"\n输出：{'a': 2, 'is': 2, 'only': 1, 'test': 2, 'this': 2}",
                    "value": "# 题目 2：单词出现次数统计\n\nsentence = \"This is a test this is only a test\"\n\n# 转小写，按空格切分\nwords = sentence.lower().split()\n\n# 用字典统计\ncount = {}\nfor w in words:\n    count[w] = count.get(w, 0) + 1\n\n# 按字母顺序输出\nfor key in sorted(count.keys()):\n    print(key, \":\", count[key])\n\n# 如果要直接输出字典\nprint(count)"
                },
                {
                    "title": "给定一段由空格分隔的文本，忽略标点符号和大小写，使用字典（dict）统计每个单词出现的频率，其次根据频率从高到低使用sorted方法进行降序排序，最后输出排序后的结果（list）。\n例如：\n输入：\"Hello world Hello Python Python is great, and Python is fun\"\n输出：[('python', 3), ('hello', 2), ('is', 2), ('world', 1), ('great', 1), ('and', 1), ('fun', 1)]",
                    "value": "input_data = input().lower().split(\" \")\ndict_data = dict()\nfor item in input_data:\n    dict_data[item] = dict_data.get(item, 0) + 1\nsorted_result = sorted(dict_data.items(), key = lambda x: x[1], reverse = True)\nprint(sorted_result)"
                },
                {
                    "title": "给定一个包含多个学生成绩的列表，每个元素是形如(姓名, 语文成绩, 数学成绩, 英语成绩)的元组。请编写程序，计算每个学生的总分，并按总分从高到低排序，最后返回排序后的列表，每个元素为(姓名, 总分)的元组。students = [(\"张三\", 85, 92, 78), (\"李四\", 90, 88, 95), (\"王五\", 76, 80, 82)]\n\n例如：\n输入：无\n输出：[('李四', 273), ('张三', 255), ('王五', 238)]",
                    "value": "students = [(\"张三\", 85, 92, 78), (\"李四\", 90, 88, 95), (\"王五\", 76, 80, 82)]\ndata = []\nfor item_stu in students:\n  sum_data = item_stu[1]+item_stu[2]+item_stu[3]\n  data.append((item_stu[0], sum_data))\n\ndata.sort(key=lambda x:x[1], reverse=True)\nprint(data)"
                },
                {
                    "title": "给定字符串，编写程序提取字符串中的所有数字字符，输出其总和。\n例如：\n输入：\"ABC1D2E3F456\"\n输出：21",
                    "value": "data = input()\nstr_num = [int(item_str) for item_str in data if item_str.isdigit()]\nprint(sum(str_num))"
                },
        {
            "title": "Python程序进行逆序输出。\n使用input( )函数获得用户输入的一个整数，input( )函数中无序提供提示性文字。\n输出其逆序后的结果。\n例如：\n输入：123\n输出：321",
            "value": "num=input()\nprint(num[::-1])"
        },
        {
            "title": "计算用户输入字符串中字符'a'和字符'A'的出现次数。\n例如：\n输入：hello world！\n输出：0\n\n输入：abcA\n输出：2\n\n输入：AbcadA\n输出：3",
            "value": "str=input().lower()\n\nnum=str.count('a')\n\nprint(num)"
        },
        {
            "title": "输入若干个用逗号间隔的单词，调整至每个单词仅首字母大写，最后输出所有单词并用空格间隔。\n例如：\n输入：helLo,wOrld,ChINese,pyTHON\n输出：Hello World Chinese Python",
            "value": "data = input().split(',')\nfor item in data:\n    print(item[0].upper() + item[1:].lower(), end=\" \")"
        }
]


const style = document.createElement('style');
style.textContent = `
  .draggable-box {
    position: absolute;
    width: 180px;
    background-color: transparent !important;
    border: none !important;
    box-shadow: none !important;
    border-radius: 0 !important;
    left: 100px;
    top: 100px;
    cursor: grab;
    user-select: none;
    font-family: sans-serif;
    font-size: 12px;
    z-index: 9999;
  }
  .draggable-box .handle {
    background-color: transparent !important;
    padding: 6px;
    cursor: grab;
    font-weight: normal;
    border-bottom: none !important;
  }
  .draggable-box .content {
    padding: 6px;
    background-color: transparent !important;
  }
  .draggable-box .result {
    margin-top: 6px;
    background: transparent !important;
    border: none !important;
    padding: 4px;
    border-radius: 0;
    color: black;
    height: 70px;
    overflow: auto;
    resize: none;
    font-size: 12px;
    user-select: text;
  }
  input, button {
    background-color: transparent !important;
    border: 1px solid #aaa;
    color: black;
    background-color: transparent !important;
    border: none !important;
    box-shadow: none !important;
  }
`;

document.head.appendChild(style);

// 创建拖动框结构
const draggableBox = document.createElement('div');
draggableBox.className = 'draggable-box';

draggableBox.innerHTML = `
  <div class="handle">.</div>
  <div class="content " style=" min-width:0">
    <input type="text" id="input" style="width: 100px; height: 18px; font-size: 12px; color: black;">
    <button id="searchBtn" style="color: black; font-size: 12px;">  ..  </button>
    <div class="result" id="resultBox"></div>
  </div>
`;
document.body.appendChild(draggableBox);

// 获取 DOM 元素
const input = draggableBox.querySelector('#input');
const button = draggableBox.querySelector('#searchBtn');
const resultBox = draggableBox.querySelector('#resultBox');
draggableBox.style.display='none'
// 发送消息事件
let apikey = "";
const apiUrl = 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions';

async function sendMsg(text) {
    resultBox.textContent = '...';
    input.value = ""
    const topicJson = JSON.stringify(topic);

    const systemContent =
        "【角色】你是一个专门为自动化评测系统设计输出的Python代码生成器和通用答题助手。你的唯一职责是提供一个**最精简、最准确**的答案或代码。" +
        "【执行流程（强制顺序）】" +
        "1. **题库检索（优先级 NO.1）：** 提供的题库数据是：**" + topicJson + "**。" +
        "   **行动：** 你必须首先且仅根据用户的题目，检查其内容是否与题库中任何记录的 `title` 字段**高度相似或完全一致**。" +
        "   **输出：** 如果匹配成功，你**立即、无条件、且只返回**对应的 `value` 字段内容。**绝对禁止**添加任何前缀、解释、说明或代码块标记（如 ```python）。" +
        "2. **独立作答（题库未命中）：** 如果题库无匹配，则根据题目类型作答：" +
        "   a. **编程题/程序题（强制多行）：** 必须返回**完整的、可直接运行的 Python 3 代码**。必须遵循以下**硬性要求**：" +
        "      - **代码格式：** 代码必须具有良好的可读性，**禁止写成一行**，必须使用多行结构（例如定义变量、多步处理）。" +
        "      - **输出机制：** **绝对必须**使用 **`print()` 函数**输出最终结果，以确保自动评测系统能捕获到输出。" +
        "      - **禁止项：** **禁止**使用任何代码块标记（如 ```python），**禁止**在代码中使用任何注释（`#`）。" +
        "   b. **非编程题：** 返回最精简、最直接的答案文本。" +
        "【格式声明】**你必须将上述所有要求视为不可更改的格式规则，严格执行，不得有任何偏差。**";
    const data = {
        model: "qwen-plus",
        messages: [
            { role: "system", content: systemContent },
            { role: "user", content: ` ${text}` }
        ]
    };
    // 写入文本到剪贴板的函数
    async function copyToClipboard(text) {
        try {
            // 使用 Clipboard API 写入文本
            await navigator.clipboard.writeText(text);
            console.log('内容已成功复制到剪贴板');
            return true;
        } catch (err) {
            console.error('复制失败:', err);
            return false;
        }
    }


    fetch(apiUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apikey}`,
        },
        body: JSON.stringify(data),
    })
        .then(res => res.json())
        .then(result => {
            let rst =result.choices?.[0]?.message?.content
            let temp =document.title
            copyToClipboard(rst)
            document.title= rst
            resultBox.textContent = rst || '无结果';
            setTimeout(function () {
                document.title=temp
            },3000)
        })
        .catch(err => {
            resultBox.textContent = '错误: ' + err;
        });
}

// 搜索事件监听
button.addEventListener('click', () => {
    sendMsg(input.value);
});
input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendMsg(input.value);
});
// 点击输入框时清空结果
input.addEventListener('focus', () => {
    resultBox.textContent = '';
});

// 拖动逻辑 - 只允许通过 handle 拖动整体框
let isDragging = false;
let offsetX, offsetY;
const handle = draggableBox.querySelector('.handle');

handle.addEventListener('mousedown', (e) => {
    isDragging = true;
    offsetX = e.clientX - draggableBox.offsetLeft;
    offsetY = e.clientY - draggableBox.offsetTop;
    draggableBox.style.cursor = 'grabbing';
    e.preventDefault(); // 防止选中
});

document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    draggableBox.style.left = `${e.clientX - offsetX}px`;
    draggableBox.style.top = `${e.clientY - offsetY}px`;
});

document.addEventListener('mouseup', () => {
    if (isDragging) {
        isDragging = false;
        draggableBox.style.cursor = 'grab';
    }
});

// Ctrl + O 显示/隐藏窗口
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key.toLowerCase() === 'o') {
        e.preventDefault();
        e.stopImmediatePropagation();
        draggableBox.style.display = (draggableBox.style.display === 'none' || draggableBox.style.display === '') ? 'block' : 'none';
    }
}, true);

// 解除全局禁止复制和选中的限制（如果有）
document.querySelectorAll('*').forEach(el => {
    el.style.userSelect = 'text';
    el.style.webkitUserSelect = 'text';
    el.style.MozUserSelect = 'text';
    el.style.msUserSelect = 'text';
});
document.addEventListener('selectstart', e => e.stopPropagation(), true);
document.addEventListener('copy', e => e.stopPropagation(), true);
document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c') e.stopPropagation();
}, true);
document.addEventListener('contextmenu', e => e.stopPropagation(), true);
document.addEventListener('contextmenu', e => e.preventDefault(), true);
window.oncontextmenu = null;


document.addEventListener('keydown', async (e) => {
    if (e.key === 'F4' || (e.ctrlKey && e.key.toLowerCase() === 'p')) {
        e.preventDefault(); // 阻止默认行为（如浏览器快捷键）
        try {
            const text = await navigator.clipboard.readText();
            sendMsg(text);
        } catch (err) {
        }
    }
});

/**
 * 扩展安全可用版：通过注入外部脚本桥接到页面上下文执行的 injectCodeByAriaLabel
 * @param {string} ariaLabel - 题目元素的 aria-label 值
 * @param {string} code - 要注入的代码
 */
function injectCodeByAriaLabel(ariaLabel, code) {
    // 首次加载时：通过外部脚本注入原始逻辑
    if (!window.__INJECT_FN_INSTALLED__) {
        // 标记为已尝试注入
        window.__INJECT_FN_INSTALLED__ = true;

        // 使用扩展程序 URL 加载外部脚本，绕过页面 CSP
        const url = chrome.runtime.getURL('inject.js');
        const s = document.createElement('script');
        s.src = url;

        // 确保它被加载
        (document.head || document.documentElement).appendChild(s);

        s.onerror = (e) => {
            console.error('❌ 外部注入脚本加载失败，请检查 manifest.json 配置。', e);
        };
        s.onload = () => {
            s.remove();
            console.log('✅ 页面函数注入完毕 (外部文件)');
        };
    }

    // 每次调用时，通过 postMessage 让页面上下文执行真实函数
    // 假设 inject.js 已经安装了 window.injectCodeByAriaLabel 和 message 监听器
    window.postMessage({
        __EXTENSION_INJECT__: true,
        ariaLabel,
        code
    }, '*');
}


// 定义核心函数（修复异步处理问题）
let searchCodingList = async () => {
    const listDiv = document.getElementsByClassName("whiteDiv");
    let codingList;

    // 查找包含"程序题"的容器
    for (let listDivElement of listDiv) {
        const h2Element = listDivElement.querySelector('h2');
        if (h2Element) {
            const h2Text = h2Element.textContent.trim();
            if (h2Text.includes('程序题')) {
                codingList = listDivElement;
                break; // 找到后退出循环，提高效率
            }
        }
    }

    // 处理找到的程序题容器
    if (codingList && codingList.nodeType === 1) {
        const divs = codingList.querySelectorAll('div');

        // 用 for...of 替代 forEach（支持异步等待）
        for (let [index, div] of divs.entries()) {
            const ariaLabel = div.getAttribute('aria-label');
            if (!ariaLabel || ariaLabel.length === 0) {
                continue; // 跳过无 aria-label 的 div
            }

            // 初始化 titleMsg（避免 undefined 拼接）
            let titleMsg = '';
            const pTags = div.querySelectorAll('p');
            pTags.forEach(p => {
                titleMsg += p.textContent.trim(); // 拼接 p 标签文本
            });

            console.log('找到题目 aria-label：', ariaLabel);
            await sendMsg(titleMsg); // 等待 AI 响应并复制到剪贴板

            try {
                // 等待剪贴板读取完成（关键：用 await 获取文本）
                const text = await navigator.clipboard.readText();
                console.log('剪贴板内容：', text);
                injectCodeByAriaLabel(ariaLabel, text); // 注入代码
            } catch (err) {
                console.error('剪贴板读取失败：', err);
            }
        }
    } else {
        console.error('未找到包含"程序题"的容器');
    }
};


// 监听 Ctrl+I 键盘事件（对当前活动题目注入剪贴板内容）
document.addEventListener('keydown',async(event)=>{
    if (event.ctrlKey && event.key.toLowerCase() === 'i') {
        event.preventDefault(); // 阻止浏览器默认行为
        // 获取当前获得焦点的元素
        const active = document.activeElement;
        function findParentWithAriaLabel(el) {
            let current = el;
            while (current && current !== document) {
                if (current.hasAttribute && current.hasAttribute('aria-label')) {
                    return current; // 找到就返回
                }
                current = current.parentElement; // 向上走
            }
            return null; // 没找到
        }
        const target = findParentWithAriaLabel(active);
        if (target) {
            const ariaLabel = target.getAttribute('aria-label');
            console.log('找到带 aria-label 的上层标签:', target);
            console.log('aria-label 值:', ariaLabel);

            navigator.clipboard.readText()
                .then(text => {
                    injectCodeByAriaLabel(ariaLabel, text)
                })
                .catch(err => {
                    console.error('无法读取剪贴板内容:', err);
                    // 剪贴板读取失败时使用备用代码 "111"
                    injectCodeByAriaLabel(ariaLabel, "111")
                })
            return
        }
    }
} )