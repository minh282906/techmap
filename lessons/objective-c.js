LESSONS["objective-c"] = [
    ["Cơ bản", "Basics", [
      ["Khai báo class", "Declaring a class",
        "File `.h` nói class có gì, file `.m` viết cách làm.",
        "The `.h` file says what a class offers; the `.m` file says how.",
        [[`#import <Foundation/Foundation.h>

@interface Cart : NSObject
@property (nonatomic, readonly) double total;
- (void)addItem:(NSString *)name price:(double)price;
@end`, "", "text"],
        [`#import "Cart.h"

@implementation Cart
- (void)addItem:(NSString *)name price:(double)price {
    _total += price;
    NSLog(@"Added %@", name);
}
@end`, "", "text"]]],
      ["Gọi hàm", "Calling methods",
        "Viết đối tượng trước, tên hàm sau, các giá trị chen giữa tên hàm.",
        "The object comes first, then the method name with values placed inside it.",
        [[`Cart *cart = [[Cart alloc] init];
[cart addItem:@"Pen" price:5.0];
NSLog(@"Total: %.2f", cart.total);

Cart *missing = nil;
[missing addItem:@"Book" price:20.0];   // does nothing, no crash`, "", "text"]]],
      ["Dùng chung với Swift", "Sharing with Swift",
        "Thêm file header vào bridging header thì Swift thấy class này như class Swift.",
        "Import the header in the bridging header and Swift sees the class as its own.",
        [[`// MyApp-Bridging-Header.h
#import "Cart.h"`, "", "text"],
        [`let cart = Cart()
cart.addItem("Pen", price: 5)
print(cart.total)`, "", "swift"]]]
    ]]
];
