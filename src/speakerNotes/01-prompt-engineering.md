# Slide 01 - Prompt Engineering

## Slide Goal

Audience hiểu:

* Prompt là nền tảng của mọi tương tác với AI.
* Prompt Engineering xuất hiện vì cách đặt câu hỏi ảnh hưởng trực tiếp đến chất lượng kết quả.
* Chưa cần biết Prompt Files, Instructions, Agent hay MCP.

---

## Speaker Script

Khi bắt đầu sử dụng AI, đa số chúng ta thường nghĩ rằng:

> AI thông minh hay không phụ thuộc vào model.

Ví dụ:

GPT-5 sẽ thông minh hơn GPT-4.

Claude Opus sẽ thông minh hơn model nhỏ hơn.

Điều đó đúng.

Nhưng chưa đủ.

GitHub có hẳn một khái niệm gọi là Prompt Engineering.

Tức là quá trình thiết kế và tinh chỉnh Prompt để AI hiểu đúng điều chúng ta muốn.

Điều thú vị là:

Cùng một AI.

Nhưng cách đặt câu hỏi khác nhau.

Có thể tạo ra kết quả hoàn toàn khác nhau.

Đó là lý do xuất hiện rất nhiều kỹ thuật Prompt Engineering.

Ví dụ:

* Chain of Thought
* Tree of Thought
* Self Refine
* Generated Knowledge
* Least-to-Most

Mục tiêu của những kỹ thuật này không phải làm AI thông minh hơn.

Mà là giúp AI hiểu đúng hơn.

Nói cách khác:

Prompt không chỉ là câu hỏi.

Prompt chính là cách chúng ta giao tiếp với AI.

Prompt càng rõ.

AI càng hiểu.

Prompt càng nhiều context.

AI càng trả lời chính xác.

---

## Audience Interaction

Hỏi khán giả:

"Có ai từng hỏi AI một câu rất ngắn, sau đó nhận được kết quả không như mong muốn chưa?"

(Chờ vài phản ứng)

Tiếp tục:

"Và sau đó phải bổ sung thêm context, thêm yêu cầu, thêm format?"

Đó chính là Prompt Engineering.

---

## Evidence

GitHub định nghĩa:

"Prompt engineering is the process of crafting prompts to guide AI toward generating the most relevant and accurate responses."

Reference:

https://docs.github.com/en/copilot/concepts/prompting/prompt-engineering

---

## Mini Example

Prompt A:

Create API

Prompt B:

Create a Spring Boot REST API.

Use DTO pattern.

Use layered architecture.

Return Markdown explanation.

Cùng một yêu cầu.

Nhưng Prompt B cung cấp nhiều context hơn.

Và thường sẽ cho kết quả tốt hơn đáng kể.

---

## Key Takeaway

Prompt Engineering giúp AI hiểu chúng ta tốt hơn.

Prompt tốt hơn.

Kết quả tốt hơn.

---

## Transition To Slide 02

Tuy nhiên.

Sau một thời gian sử dụng GitHub Copilot hoặc ChatGPT.

Một vấn đề mới xuất hiện.

Không phải chất lượng Prompt.

Mà là...

Chúng ta liên tục phải viết lại cùng một Prompt.

Và đó là lý do của slide tiếp theo.

PROMPT ALONE IS NOT ENOUGH.
