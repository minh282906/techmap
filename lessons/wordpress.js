LESSONS["wordpress"] = [
    ["Phát triển với WordPress", "Developing with WordPress", [
      ["Hook", "Hooks",
        "Plugin gắn vào WordPress qua hook. Action chạy thêm việc, filter sửa một giá trị rồi trả lại. Không bao giờ sửa file lõi vì lần cập nhật sau sẽ mất.",
        "Plugins attach to WordPress through hooks. Actions do extra work; filters change a value and return it. Never edit core files, since the next update overwrites them.",
        [[`<?php
/* Plugin Name: Reading time */
add_filter('the_content', function ($content) {
    if (!is_singular('post')) return $content;
    $minutes = max(1, round(str_word_count(wp_strip_all_tags($content)) / 200));
    return '<p>' . esc_html($minutes) . ' min read</p>' . $content;
});`, ""]]],
      ["Loại nội dung riêng và REST", "Custom post types and REST",
        "Đăng ký post type cho nội dung khác bài viết, ví dụ sản phẩm. `show_in_rest` bật cả editor khối lẫn REST API.",
        "Register a post type for content that isn't a post, such as products. `show_in_rest` enables both the block editor and the REST API.",
        [[`<?php
add_action('init', function () {
    register_post_type('book', [
        'label' => 'Books', 'public' => true, 'has_archive' => true,
        'show_in_rest' => true, 'supports' => ['title', 'editor', 'thumbnail'],
    ]);
});
// GET /wp-json/wp/v2/book?per_page=5`, ""]]],
      ["An toàn", "Security",
        "Ba việc bắt buộc với form: kiểm tra quyền, kiểm tra nonce, làm sạch dữ liệu vào. Khi in ra thì escape, khi truy vấn thì dùng `prepare`.",
        "Every form handler needs three things: a capability check, a nonce check and sanitised input. Escape on output and use `prepare` for queries.",
        [[`<?php
if (!current_user_can('edit_posts')) wp_die('Forbidden');
check_admin_referer('save_note');
$note = sanitize_text_field(wp_unslash($_POST['note'] ?? ''));
$row = $wpdb->get_row($wpdb->prepare("SELECT * FROM {$wpdb->prefix}notes WHERE id = %d", $id));
echo esc_html($row->note);`, ""]]]
    ]]
];
