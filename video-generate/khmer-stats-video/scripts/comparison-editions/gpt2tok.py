# GPT-2 BPE via the installed tiktoken package, built from the vocab.bpe/encoder.json data files in rasbt/LLMs-from-scratch (data only).
import tiktoken
from tiktoken.load import data_gym_to_mergeable_bpe_ranks
def enc():
    import tiktoken.load as L; L.read_file=lambda p: open(p.replace('file://',''),'rb').read(); L.read_file_cached=lambda p,h=None: L.read_file(p)
    ranks=L.data_gym_to_mergeable_bpe_ranks('file:///home/claude/gpt2data/vocab.bpe','file:///home/claude/gpt2data/encoder.json')
    return tiktoken.Encoding(name='gpt2-local',pat_str=r"""'(?:[sdmt]|ll|ve|re)| ?\p{L}+| ?\p{N}+| ?[^\s\p{L}\p{N}]+|\s+(?!\S)|\s+""",
        mergeable_ranks=ranks,special_tokens={'<|endoftext|>':50256})
if __name__=='__main__':
    e=enc()
    for s in ['Books, websites and Wikipedia!','Hello, do you like tea? <|endoftext|> In the sunlit terraces of someunknownPlace.','Akwirw ier']:
        ids=e.encode(s,allowed_special={'<|endoftext|>'}); print(s,'|',ids,'|',[e.decode([i]) for i in ids])
