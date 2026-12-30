LESSONS["gemma"] = [
    ["Dùng Gemma", "Using Gemma", [
      ["Chọn bản", "Choosing a version",
        "Kích thước dưới đây là của file trên Ollama. Chừa thêm 1 đến 3 GB cho context.",
        "The sizes below are for the files on Ollama. Leave another 1 to 3 GB for context.",
        [[`ollama run gemma4:e2b     # from about 4.3 GB
ollama run gemma4:12b     # about 8 GB, needs a 12 GB card to be comfortable
ollama run gemma4:26b     # 16 GB and up`, "", "sh"]]],
      ["Hỏi về ảnh", "Asking about an image",
        "Kèm đường dẫn ảnh trong câu hỏi. Hợp để mô tả, phân loại. Đọc chữ nhỏ hoặc cần chính xác thì dùng OCR riêng.",
        "Put the image path in the question. Good for describing and sorting. For small text or exact reading, use a dedicated OCR tool.",
        [[`ollama run gemma4:e2b "What is in this photo? ./receipt.jpg"`, "", "sh"]]],
      ["Bắt model dựa vào tài liệu", "Keeping it to your text",
        "Đưa đoạn văn bản vào và cho phép nó trả lời không biết. Cách này giảm bịa nhiều hơn là đổi sang model lớn hơn một chút.",
        "Supply the text and allow it to say it doesn't know. This cuts invention more than moving to a slightly larger model.",
        [[`Answer using only the text between the lines.
If the answer is not there, reply: not in the text.
---
Returns are accepted within 14 days with a receipt.
---
Question: Can I return an item after three weeks?`, "", "text"]]]
    ]]
];
