import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { STORAGE_KEY } from '../cv/useCv';

const preview = () => within(screen.getByRole('article', { name: 'Resume preview' }));
const click = (name) => userEvent.click(screen.getByRole('button', { name }));

beforeEach(() => localStorage.clear());

describe('App', () => {
  it('updates the preview while typing', async () => {
    render(<App />);
    expect(screen.getByText('Your resume will appear here')).toBeInTheDocument();
    await userEvent.type(screen.getByLabelText('Full name'), 'Ada Lovelace');
    expect(preview().getByRole('heading', { name: 'Ada Lovelace' })).toBeInTheDocument();
    expect(document.title).toBe('Ada Lovelace - Resume');
  });

  it('supports several jobs, with reordering, removal and undo', async () => {
    render(<App />);
    await click('Add a job');
    expect(screen.getByLabelText('Position')).toHaveFocus();
    await userEvent.keyboard('First');
    await click('Add a job');
    await userEvent.keyboard('Second');

    const titles = () =>
      preview().queryAllByRole('heading', { level: 3 }).map((heading) => heading.textContent);
    expect(titles()).toEqual(['First', 'Second']);
    await click('Move Second up');
    expect(titles()).toEqual(['Second', 'First']);
    await click('Remove Second');
    expect(titles()).toEqual(['First']);
    await click('Undo');
    expect(titles()).toEqual(['Second', 'First']);
  });

  it('keeps the CV after a reload', async () => {
    const { unmount } = render(<App />);
    await userEvent.type(screen.getByLabelText('Full name'), 'Ada');
    unmount();
    render(<App />);
    expect(screen.getByLabelText('Full name')).toHaveValue('Ada');
  });

  it('starts empty when the saved data is damaged', () => {
    localStorage.setItem(STORAGE_KEY, '{broken');
    render(<App />);
    expect(screen.getByLabelText('Full name')).toHaveValue('');
  });

  it('loads the example, clears it, and can undo clearing', async () => {
    render(<App />);
    await click('Load an example');
    expect(preview().getByText('Amina Example')).toBeInTheDocument();
    await click('Clear');
    expect(screen.getByText('Your resume will appear here')).toBeInTheDocument();
    await click('Undo');
    expect(preview().getByText('Amina Example')).toBeInTheDocument();
  });

  it('switches design from the gallery', async () => {
    render(<App />);
    await click('Load an example');
    const sections = () =>
      preview().getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent);
    expect(sections().slice(0, 3)).toEqual(['Summary', 'Experience', 'Education']);

    await click('Change design');
    expect(screen.getByRole('button', { name: /^Classic/ })).toHaveAttribute('aria-pressed', 'true');
    await click(/^Student/);
    expect(screen.getByRole('article', { name: 'Resume preview' })).toHaveAttribute(
      'data-template',
      'student',
    );
    expect(sections().slice(0, 3)).toEqual(['Summary', 'Education', 'Projects']);
    expect(screen.queryByRole('button', { name: /^Classic/ })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Change design' })).toHaveFocus();
  });

  it('switches between resume and CV without losing entries', async () => {
    render(<App />);
    expect(screen.getByRole('radio', { name: 'Resume' })).toBeChecked();
    expect(screen.queryByRole('button', { name: 'Add a publication' })).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('radio', { name: 'CV' }));
    await click('Add a publication');
    await userEvent.keyboard('My paper');
    const sheet = () => within(screen.getByRole('article', { name: 'CV preview' }));
    expect(sheet().getByRole('heading', { name: 'Publications' })).toBeInTheDocument();

    await userEvent.click(screen.getByRole('radio', { name: 'Resume' }));
    expect(preview().queryByText('My paper')).not.toBeInTheDocument();
    expect(screen.getByText(/1 entry is hidden, not deleted/)).toBeInTheDocument();

    await userEvent.click(screen.getByRole('radio', { name: 'CV' }));
    expect(sheet().getByText('My paper')).toBeInTheDocument();
  });

  it('keeps the document type when clearing', async () => {
    render(<App />);
    await userEvent.click(screen.getByRole('radio', { name: 'CV' }));
    await click('Load an example');
    await click('Clear');
    expect(screen.getByText('Your CV will appear here')).toBeInTheDocument();
  });

  it('flags a malformed email after leaving the field', async () => {
    render(<App />);
    const email = screen.getByLabelText('Email');
    await userEvent.type(email, 'ada@');
    expect(email).not.toHaveAttribute('aria-invalid');
    await userEvent.tab();
    expect(email).toHaveAttribute('aria-invalid', 'true');
  });

  it('opens a saved file and reports a bad one', async () => {
    render(<App />);
    const input = screen.getByLabelText('Saved file');
    await userEvent.upload(input, new File(['nope'], 'bad.json', { type: 'application/json' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('not valid JSON');

    const good = JSON.stringify({ personal: { name: 'Grace Hopper' } });
    await userEvent.upload(input, new File([good], 'cv.json', { type: 'application/json' }));
    await waitFor(() => expect(screen.getByLabelText('Full name')).toHaveValue('Grace Hopper'));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('prints only when there is something to print', async () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => {});
    render(<App />);
    expect(screen.getByRole('button', { name: 'Download PDF' })).toBeDisabled();
    await click('Load an example');
    await click('Download PDF');
    expect(print).toHaveBeenCalledOnce();
    print.mockRestore();
  });
});
