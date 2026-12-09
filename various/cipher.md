Cipher
======

> [!WARNING]
> This is only for fun



* https://en.wikipedia.org/wiki/Alphabet_(formal_languages)



Substitution ciphers
--------------------

### Plaintext and ciphertext alphabets

In a simple substitution cipher like `rot` the input and output alphabets are commonly the same, so for eg rot3 means that chars:

	abcdefghijklmnopqrstuvwxyz

Map to:

	defghijklmnopqrstuvwxyzabc

Which is okay for simple inputs.

But it raises the question of what to do with unknown chars in the input - eg should they stay unmapped, be elided (which would make the cipher partially one-way), or something else?

Also, the output could be from an entirely different set of characters, symbols, strings, etc.

And obvs a somewhat realistic version of any of this would work on the raw data (*bytes) instead to avoid a bunch of this stuff.


The relative sizes of the input and output symbol sets matter as well.
If the ciphertext alphabet is smaller then you'll get data loss.
It could be larger though, if the transform fn can map to the entire space (with different settings).




### mapper/transformer functions

So it kind of boils down to a few mapper functions.

1. The input gets mapped to 'positions' in the plaintext-space
2. The positions get transformed to other positions
3. The final positions get mapped to symbols in the ciphertext-space



### Maps for alphabets?

trying to sort out a half decent way to do this

	ie going from symbol to index and vice versa