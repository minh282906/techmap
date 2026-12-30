LESSONS["rails"] = [
    ["Dùng Rails", "Using Rails", [
      ["Scaffold và route", "Scaffolds and routes",
        "`resources` sinh đủ bảy route chuẩn REST. Generator tạo model, migration, controller và test.",
        "`resources` creates the seven standard REST routes. Generators make the model, migration, controller and tests.",
        [[`rails new blog && cd blog
bin/rails generate scaffold Post title:string body:text
bin/rails db:migrate
bin/dev`, "", "sh"],
        [`Rails.application.routes.draw do
  resources :posts do
    resources :comments, only: %i[create destroy]
  end
  root "posts#index"
end`, ""]]],
      ["Active Record", "Active Record",
        "Quan hệ và ràng buộc khai trong model. `includes` tránh N+1. Đặt thêm index unique ở database vì `validates` không chặn được hai request cùng lúc.",
        "Declare associations and validations in the model. `includes` avoids N+1. Add a unique index in the database too, since `validates` can't stop two simultaneous requests.",
        [[`class Post < ApplicationRecord
  belongs_to :author, class_name: "User"
  has_many :comments, dependent: :destroy
  validates :title, presence: true, length: { maximum: 200 }
  scope :published, -> { where.not(published_at: nil) }
end

Post.published.includes(:author).order(published_at: :desc).limit(20)`, ""]]],
      ["Hotwire", "Hotwire",
        "Turbo Frame chỉ thay phần trang nằm trong frame. Server vẫn trả HTML nên hiếm khi cần viết JavaScript.",
        "A Turbo Frame replaces only the part of the page inside it. The server still returns HTML, so JavaScript is rarely needed.",
        [[`<%= turbo_frame_tag post do %>
  <h2><%= post.title %></h2>
  <%= link_to "Edit", edit_post_path(post) %>
<% end %>`, ""],
        [`def update
  if @post.update(params.expect(post: %i[title body]))
    redirect_to @post
  else
    render :edit, status: :unprocessable_content
  end
end`, ""]]]
    ]]
];
