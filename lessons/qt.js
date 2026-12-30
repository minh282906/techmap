LESSONS["qt"] = [
    ["Dùng Qt", "Using Qt", [
      ["Signal và slot", "Signals and slots",
        "Đối tượng phát signal, slot nhận. Dùng cú pháp con trỏ hàm để compiler kiểm tra kiểu. Con có parent thì được parent tự giải phóng.",
        "Objects emit signals and slots receive them. Use the function pointer syntax so the compiler checks types. A child with a parent is freed by that parent.",
        [[`#include <QApplication>
#include <QPushButton>
#include <QVBoxLayout>

int main(int argc, char *argv[]) {
    QApplication app(argc, argv);
    QWidget window;
    auto *layout = new QVBoxLayout(&window);
    auto *button = new QPushButton("Clicked 0");
    layout->addWidget(button);
    int count = 0;
    QObject::connect(button, &QPushButton::clicked, [&] {
        button->setText(QString("Clicked %1").arg(++count));
    });
    window.show();
    return app.exec();
}`, ""]]],
      ["QML", "QML",
        "QML mô tả giao diện, logic nặng để trong C++. Thuộc tính là binding: nguồn đổi thì giá trị tự tính lại.",
        "QML describes the UI and heavy logic stays in C++. Properties are bindings: when the source changes, the value recomputes.",
        [[`import QtQuick
import QtQuick.Controls

ApplicationWindow {
    visible: true; width: 320; height: 200
    property int count: 0
    Column {
        anchors.centerIn: parent
        Label { text: "Count: " + count }
        Button { text: "Add"; onClicked: count++ }
    }
}`, ""]]],
      ["License", "Licensing",
        "Bản mã nguồn mở theo LGPL: app đóng mã nguồn vẫn dùng được nếu link động và cho người dùng thay thư viện. Một số module chỉ có GPL hoặc bản thương mại, kiểm tra trước khi dùng.",
        "The open-source edition is LGPL: closed apps may use it if they link dynamically and let users replace the library. Some modules are GPL or commercial only, so check first.",
        []]
    ]]
];
