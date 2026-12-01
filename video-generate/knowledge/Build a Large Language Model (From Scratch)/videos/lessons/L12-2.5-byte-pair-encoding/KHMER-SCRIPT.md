# Lesson 2.5 — Byte Pair Encoding: How GPT-2 Handles Unfamiliar Words

| Scene | Focus | Khmer narration | On-screen text |
|---|---|---|---|
| 1 | Hook | តើ Tokenizer របស់ GPT-2 ធ្វើដូចម្តេចពេលជួបពាក្យមិនស្គាល់? Byte Pair Encoding អាចតំណាងពាក្យនោះដោយប្រើបំណែកតូចៗ។ | Byte Pair Encoding · unfamiliar text → Subwords |
| 2 | Build merges | ក្នុងឧទាហរណ៍សាមញ្ញនេះ យើងចាប់ផ្ដើមពីបំណែកនៃ low, low និង lot។ គូ l និង o លេចឡើងបីដង។ យើងផ្សំវាជា lo។ បន្ទាប់មក គូ lo និង w លេចឡើងពីរដង ហើយអាចផ្សំជា low។ | l + o → lo · 3 / lo + w → low · 2 |
| 3 | GPT-2 in practice | សៀវភៅប្រើ tiktoken ជាមួយ GPT-2 encoding។ Encode ផ្ដល់ Token IDs ហើយ Decode បង្កើតអត្ថបទមកវិញ។ ក្នុង encoding នេះ End of Text មាន ID 50256 ហើយ Vocabulary មាន 50257 entries។ | tiktoken · GPT-2 · End of Text ID 50256 · Vocabulary 50257 |
| 4 | Unfamiliar input | សម្រាប់អត្ថបទមិនស្គាល់ Akwirw ier ក្នុងសៀវភៅ Tokenizer ប្រើ Ak, w, ir, w, ចន្លោះទទេ និង ier។ Decode ភ្ជាប់បំណែកទាំងនេះមកវិញ។ គំរូអាចទទួលអត្ថបទនេះ ទោះពាក្យទាំងមូលគ្មាន Token តែមួយក៏ដោយ។ | Ak / w / ir / w / ␠ / ier → Akwirw ier |
| 5 | Quick check | សាកឆ្លើយមើល។ សម្រាប់ GPT-2 ពេលជួបពាក្យមិនស្គាល់ តើយើងជំនួសដោយ Unknown Token ឬប្រើបំណែកដែល Tokenizer អាចតំណាងបាន? | Unknown Token or Subword pieces? |
