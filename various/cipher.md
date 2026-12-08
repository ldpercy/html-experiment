Cipher
======

> [!WARNING]
> This is only for fun


Plaintext and ciphertext alphabets
----------------------------------

In a simple substitution cipher like Rot the input and output alphabets are commonly the same, so for eg rot3 means that chars:

	abcdefghijklmnopqrstuvwxyz

Map to:

	defghijklmnopqrstuvwxyzabc

Which is okay for simple inputs.

But it raises the question of what to do with unknown chars in the input - eg should they stay unmapped, be elided (which would make the cipher partially one-way), or something else?

Also, the output could be from an entirely different set of characters, symbols, strings, etc.

And obvs a semi realistic version of any of this would work on the raw data instead to avoid a bunch of this stuff.


The relative sizes of the input and output symbol sets matter as well.
If the ciphertext alphabet is smaller then you'll get data loss.
It could be larger though, if the transform fn can map to the entire space (with different settings).



