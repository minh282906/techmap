LESSONS["solidity"] = [
    ["Cơ bản", "Basics", [
      ["Hợp đồng đầu tiên", "A first contract",
        "Solidity viết smart contract chạy trên EVM: Ethereum và các chuỗi tương thích như Base, Arbitrum, Polygon. Contract đã triển khai thì không sửa được, và mỗi lệnh ghi đều tốn phí gas. Cách học nhanh nhất là Remix, chạy ngay trên trình duyệt.",
        "Solidity writes smart contracts for the EVM: Ethereum and compatible chains such as Base, Arbitrum and Polygon. A deployed contract can't be edited, and every write costs gas. The quickest way to learn is Remix, which runs in the browser.",
        [[`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Counter {
    uint256 public count;

    function increment() external {
        count += 1;
    }
}`, ""]]],
      ["Kiểu dữ liệu", "Data types",
        "Không có số thực: tiền tính bằng đơn vị nhỏ nhất, `1 ether` là `10^18` wei. Biến chưa gán có giá trị 0. Từ bản 0.8, tràn số tự làm giao dịch thất bại.",
        "There are no floating-point numbers: money is counted in the smallest unit, and `1 ether` is `10^18` wei. Unassigned variables are 0. Since 0.8, overflow makes the transaction fail.",
        [[`contract Types {
    uint256 public total = 100;       // 0 to 2^256 - 1
    int256 public delta = -5;
    bool public open = true;
    address public owner = msg.sender;
    bytes32 public id = keccak256("order-1");
    string public name = "Shop";

    uint256 public constant FEE = 0.01 ether;
    uint256 public immutable startedAt = block.timestamp;

    enum Status { Pending, Paid, Shipped }
    Status public status = Status.Paid;
}`, ""]]],
      ["Struct, mapping, mảng", "Structs, mappings, arrays",
        "`mapping` tra theo khóa, không duyệt được và không biết có bao nhiêu khóa. Tránh lặp qua mảng dài không giới hạn vì có thể hết gas và kẹt vĩnh viễn.",
        "A `mapping` looks up by key, but can't be iterated or counted. Avoid looping over an unbounded array, since it may run out of gas and get stuck forever.",
        [[`contract Orders {
    struct Order {
        address buyer;
        uint96 amount;
        bool paid;
    }

    Order[] public orders;
    mapping(address => uint256) public spent;
    mapping(address => mapping(address => bool)) public trusted;

    function add(uint96 amount) external returns (uint256 id) {
        id = orders.length;
        orders.push(Order({buyer: msg.sender, amount: amount, paid: false}));
        spent[msg.sender] += amount;
    }
}`, ""]]],
      ["storage, memory, calldata", "storage, memory, calldata",
        "`storage` nằm trên blockchain, ghi rất đắt. `memory` là bộ nhớ tạm trong lúc gọi. `calldata` là tham số chỉ đọc, rẻ nhất cho hàm `external`.",
        "`storage` lives on the blockchain and is very expensive to write. `memory` is temporary for the call. `calldata` is read-only input and the cheapest for `external` functions.",
        [[`contract Locations {
    uint256[] private items;

    function sum(uint256[] calldata input) external pure returns (uint256 total) {
        for (uint256 i = 0; i < input.length; i++) total += input[i];
    }

    function firstToZero() external {
        uint256[] storage ref = items;    // points at the real data
        ref[0] = 0;
    }

    function copyFirst() external view returns (uint256) {
        uint256[] memory copy = items;    // full copy, changes are lost
        copy[0] = 0;
        return items[0];
    }
}`, ""]]]
    ]],
    ["Hàm và quyền", "Functions and permissions", [
      ["Hàm và visibility", "Functions and visibility",
        "`external` gọi từ ngoài, `public` cả hai, `internal` cho contract con, `private` chỉ trong contract. `view` chỉ đọc, `pure` không đụng tới state. `private` không giấu được dữ liệu: ai cũng đọc được storage trên chuỗi.",
        "`external` is called from outside, `public` from both, `internal` includes derived contracts and `private` only this one. `view` only reads and `pure` touches no state. `private` hides nothing: anyone can read storage on the chain.",
        [[`contract Pricing {
    uint256 private base = 100;

    function price(uint256 qty) public view returns (uint256) {
        return _discount(base * qty, qty);
    }

    function _discount(uint256 total, uint256 qty) internal pure returns (uint256) {
        return qty >= 10 ? (total * 90) / 100 : total;   // multiply before dividing
    }
}`, ""]]],
      ["Kiểm tra và báo lỗi", "Checks and errors",
        "`require` và `revert` hủy toàn bộ giao dịch, trả lại mọi thay đổi. Lỗi tự định nghĩa rẻ gas hơn chuỗi thông báo. `modifier` dùng lại điều kiện cho nhiều hàm.",
        "`require` and `revert` cancel the whole transaction and undo every change. Custom errors use less gas than text messages. A `modifier` reuses a condition across functions.",
        [[`contract Vault {
    error NotOwner(address caller);
    error TooMuch(uint256 asked, uint256 available);

    address public immutable owner = msg.sender;
    uint256 public limit = 10 ether;

    modifier onlyOwner() {
        if (msg.sender != owner) revert NotOwner(msg.sender);
        _;
    }

    function setLimit(uint256 value) external onlyOwner {
        require(value > 0, "limit is zero");
        if (value > 100 ether) revert TooMuch(value, 100 ether);
        limit = value;
    }
}`, ""]]],
      ["Event", "Events",
        "Event ghi log để ứng dụng bên ngoài theo dõi, rẻ hơn storage nhiều nhưng contract không đọc lại được. Tham số `indexed` lọc được khi tìm, tối đa ba.",
        "Events write logs for outside applications to follow. They cost far less than storage, but contracts can't read them back. `indexed` parameters can be filtered, up to three.",
        [[`contract Shop {
    event Purchased(address indexed buyer, uint256 indexed itemId, uint256 price);

    function buy(uint256 itemId) external payable {
        emit Purchased(msg.sender, itemId, msg.value);
    }
}`, ""]]],
      ["Kế thừa và interface", "Inheritance and interfaces",
        "Kế thừa bằng `is`, hàm muốn ghi đè được phải có `virtual`. Interface dùng để gọi contract khác. Đừng tự viết token hay phân quyền từ đầu, hãy kế thừa OpenZeppelin đã được kiểm tra kỹ.",
        "Inherit with `is`; only `virtual` functions can be overridden. Interfaces are used to call other contracts. Don't write tokens or access control from scratch; inherit from the well-reviewed OpenZeppelin.",
        [[`import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

contract Points is ERC20, Ownable {
    constructor() ERC20("Points", "PTS") Ownable(msg.sender) {
        _mint(msg.sender, 1_000 * 10 ** decimals());
    }

    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }
}

interface IPrice {
    function latest() external view returns (uint256);
}`, ""]]]
    ]],
    ["Tiền và bảo mật", "Money and security", [
      ["Nhận và gửi ETH", "Receiving and sending ETH",
        "Hàm nhận tiền phải có `payable`, số tiền nằm trong `msg.value`. Gửi bằng `call` và luôn kiểm tra kết quả. Nên để người dùng tự rút thay vì tự động gửi cho nhiều người.",
        "Functions that take money must be `payable`, with the amount in `msg.value`. Send with `call` and always check the result. Let users withdraw for themselves instead of pushing payments to many people.",
        [[`contract Bank {
    mapping(address => uint256) public balances;

    receive() external payable {
        balances[msg.sender] += msg.value;
    }

    function withdraw(uint256 amount) external {
        require(balances[msg.sender] >= amount, "not enough");
        balances[msg.sender] -= amount;                      // update first
        (bool ok, ) = msg.sender.call{value: amount}("");    // then send
        require(ok, "send failed");
    }
}`, ""]]],
      ["Reentrancy", "Reentrancy",
        "Khi bạn gửi tiền cho một contract, nó có thể gọi ngược lại hàm của bạn trước khi hàm chạy xong. Nếu số dư chưa trừ, nó rút được nhiều lần. Thứ tự đúng: kiểm tra, cập nhật state, rồi mới gọi ra ngoài; thêm `ReentrancyGuard` cho chắc.",
        "When you send money to a contract, it can call back into your function before it finishes. If the balance hasn't been reduced yet, it withdraws repeatedly. The right order is check, update state, then call out; add `ReentrancyGuard` for safety.",
        [[`// WRONG: sends before updating the balance
function withdrawAll() external {
    uint256 amount = balances[msg.sender];
    (bool ok, ) = msg.sender.call{value: amount}("");
    require(ok);
    balances[msg.sender] = 0;
}

// RIGHT
function withdrawAllSafe() external nonReentrant {
    uint256 amount = balances[msg.sender];
    balances[msg.sender] = 0;
    (bool ok, ) = msg.sender.call{value: amount}("");
    require(ok, "send failed");
}`, ""]]],
      ["Lỗi bảo mật hay gặp", "Common security mistakes",
        "Contract giữ tiền thật nên phải được kiểm tra độc lập trước khi chạy. Các lỗi thường gặp: quên phân quyền, dùng `tx.origin` để xác thực, lấy số ngẫu nhiên từ dữ liệu block, tin vào giá từ một sàn duy nhất.",
        "Contracts hold real money, so get an independent audit before launch. Common mistakes are missing access control, authenticating with `tx.origin`, taking randomness from block data and trusting the price from a single exchange.",
        [[`// WRONG: a malicious contract in the middle passes this check
require(tx.origin == owner);

// RIGHT
require(msg.sender == owner);

// WRONG: block producers can influence this
uint256 winner = uint256(keccak256(abi.encode(block.timestamp))) % players.length;

// RIGHT: use a verifiable random function such as Chainlink VRF`, ""]]]
    ]],
    ["Công cụ", "Tools", [
      ["Test với Foundry", "Testing with Foundry",
        "Foundry viết test bằng chính Solidity và chạy rất nhanh. Hàm test có tham số sẽ được thử với nhiều giá trị ngẫu nhiên. Hardhat là lựa chọn nếu muốn viết test bằng TypeScript.",
        "Foundry writes tests in Solidity itself and runs fast. A test function with parameters is tried with many random values. Hardhat is the choice if you prefer tests in TypeScript.",
        [[`import {Test} from "forge-std/Test.sol";
import {Bank} from "../src/Bank.sol";

contract BankTest is Test {
    Bank bank = new Bank();
    address user = makeAddr("user");

    function testFuzz_DepositThenWithdraw(uint96 amount) public {
        vm.deal(user, amount);
        vm.startPrank(user);
        (bool ok, ) = address(bank).call{value: amount}("");
        assertTrue(ok);
        bank.withdraw(amount);
        assertEq(user.balance, amount);
    }

    function test_RevertWhen_NotEnough() public {
        vm.expectRevert("not enough");
        bank.withdraw(1);
    }
}`, ""],
        [`forge init shop
forge test -vvv
anvil                    # local test chain`, "", "sh"]]],
      ["Gọi từ web", "Calling from the web",
        "Giao diện web nói chuyện với contract qua địa chỉ và ABI. Thư viện hay dùng là viem và ethers. Đọc thì miễn phí, ghi thì người dùng phải ký bằng ví. Thử trên testnet như Sepolia trước.",
        "A web page talks to a contract through its address and ABI. The common libraries are viem and ethers. Reads are free, while writes must be signed in the user's wallet. Try a testnet such as Sepolia first.",
        [[`import { createPublicClient, createWalletClient, custom, http, parseEther } from "viem";
import { sepolia } from "viem/chains";

const reader = createPublicClient({ chain: sepolia, transport: http() });
const balance = await reader.readContract({
  address, abi, functionName: "balances", args: [user],
});

const wallet = createWalletClient({ chain: sepolia, transport: custom(window.ethereum) });
const [account] = await wallet.requestAddresses();
const hash = await wallet.writeContract({
  address, abi, functionName: "withdraw", args: [parseEther("0.1")], account,
});
await reader.waitForTransactionReceipt({ hash });`, ""]]]
    ]]
];
