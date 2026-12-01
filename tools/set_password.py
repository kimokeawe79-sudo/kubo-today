#!/usr/bin/env python3
"""Set (or remove) the kubo.today site username + password.

Run it yourself so the password is never typed anywhere else:
    python3 tools/set_password.py          # set or change
    python3 tools/set_password.py --off    # remove the gate (site open)

Only a salted SHA-256 hash is written to a/kk-gate.js. Changing the
password signs every device out. Push to GitHub afterwards to publish.
"""
import getpass, hashlib, os, re, secrets, sys

GATE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'a', 'kk-gate.js')


def write(salt, digest):
    s = open(GATE, encoding='utf-8').read()
    s = re.sub(r"var SALT = '[^']*';", f"var SALT = '{salt}';", s, count=1)
    s = re.sub(r"var HASH = '[^']*';", f"var HASH = '{digest}';", s, count=1)
    open(GATE, 'w', encoding='utf-8').write(s)


def main():
    if '--off' in sys.argv:
        write('', '')
        print('Gate removed. Push to GitHub to publish.')
        return
    user = input('Username: ').strip().lower()
    if not user:
        sys.exit('Username cannot be empty.')
    pw = getpass.getpass('Password (hidden): ')
    if len(pw) < 6:
        sys.exit('Use at least 6 characters.')
    if getpass.getpass('Password again: ') != pw:
        sys.exit('Passwords did not match. Nothing changed.')
    salt = secrets.token_hex(16)
    digest = hashlib.sha256(f'{salt}\n{user}\n{pw}'.encode()).hexdigest()
    write(salt, digest)
    print('Saved. Username is not case-sensitive; password is.')


if __name__ == '__main__':
    main()
